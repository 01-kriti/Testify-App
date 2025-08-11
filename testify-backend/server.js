const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const jwt =require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const port = process.env.PORT || 3001;
// IMPORTANT: Use a long, complex, secret string in a real application
const JWT_SECRET = 'your-super-secret-key-that-is-long-and-secure'; 

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// --- DATABASE CONNECTION ---
// IMPORTANT: Replace with your actual database credentials
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'kriti', // Replace with your MySQL password
    database: 'testify_db'
};

let connection;

async function connectToDatabase() {
    try {
        connection = await mysql.createConnection(dbConfig);
        console.log('Successfully connected to the MySQL database.');
    } catch (error) {
        console.error('Error connecting to MySQL database:', error);
        process.exit(1);
    }
}

// Middleware to verify JWT and add user to request object
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user; // Add the decoded user payload to the request
        next();
    });
};

// Middleware to check for admin role
const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Forbidden: Admins only.' });
    }
};

// --- API ROUTES ---

// POST /api/register - Register a new user
app.post('/api/register', async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        // New users are registered with the default 'user' role
        const query = 'INSERT INTO User (name, email, password) VALUES (?, ?, ?)';
        const [result] = await connection.execute(query, [name, email, hashedPassword]);
        
        res.status(201).json({ message: 'User registered successfully.', userId: result.insertId });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'Email already exists.' });
        }
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Error registering user.' });
    }
});

// POST /api/login - Login a user and return a token
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
     if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    try {
        const query = 'SELECT * FROM User WHERE email = ?';
        const [rows] = await connection.execute(query, [email]);
        const user = rows[0];

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // Create a token with user info, including their role
        const tokenPayload = { u_id: user.u_id, name: user.name, email: user.email, role: user.role };
        const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '1h' });
        
        res.json({ token, user: tokenPayload });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Error logging in.' });
    }
});

// GET /api/quizzes - Get all available quizzes
app.get('/api/quizzes', authenticateToken, async (req, res) => {
    try {
        // UPDATED QUERY: Includes a count of submissions for each quiz
        const query = `
            SELECT 
                q.q_id as id, 
                q.name, 
                q.category,
                q.difficulty,
                (SELECT COUNT(*) FROM Question WHERE Question.q_id = q.q_id) as questions, 
                (SELECT COUNT(*) FROM Result WHERE Result.q_id = q.q_id) as submissions
            FROM Quiz q
        `;
        const [quizzes] = await connection.execute(query);
        res.json(quizzes);
    } catch (error) {
        console.error('Error fetching quizzes:', error);
        res.status(500).json({ message: 'Error fetching quizzes.' });
    }
});

// GET /api/quizzes/:quizId/questions - Get questions for a specific quiz
app.get('/api/quizzes/:quizId/questions', authenticateToken, async (req, res) => {
    const { quizId } = req.params;
    try {
        // *** THIS IS THE FIX: Added ORDER BY RAND() to both queries ***
        const questionsQuery = 'SELECT ques_id, text, marks, explanation FROM Question WHERE q_id = ? ORDER BY RAND()';
        const [questions] = await connection.execute(questionsQuery, [quizId]);

        const optionsQuery = `
            SELECT o.o_id, o.ques_id, o.text 
            FROM Options o
            JOIN Question q ON o.ques_id = q.ques_id
            WHERE q.q_id = ?
            ORDER BY RAND()
        `;
        const [options] = await connection.execute(optionsQuery, [quizId]);

        // Structure the data by mapping options to their questions
        const structuredQuestions = questions.map(q => ({
            ...q,
            options: options.filter(o => o.ques_id === q.ques_id)
        }));

        res.json(structuredQuestions);
    } catch (error) {
        console.error(`Error fetching questions for quiz ${quizId}:`, error);
        res.status(500).json({ message: 'Error fetching questions.' });
    }
});

// GET /api/history - Get a user's quiz history
app.get('/api/history', authenticateToken, async (req, res) => {
    try {
        const u_id = req.user.u_id;
        const query = `
            SELECT r.res_id, q.name as quizName, r.score, r.timestamp as date
            FROM Result r
            JOIN Quiz q ON r.q_id = q.q_id
            WHERE r.u_id = ?
            ORDER BY r.timestamp DESC
        `;
        const [history] = await connection.execute(query, [u_id]);
        res.json(history);
    } catch (error) {
        console.error('Error fetching history:', error);
        res.status(500).json({ message: 'Error fetching history.' });
    }
});


// POST /api/results - Submit quiz answers and get result
app.post('/api/results', authenticateToken, async (req, res) => {
    const { quizId, answers, time_taken } = req.body;
    const u_id = req.user.u_id;

    if (!quizId || !answers) {
        return res.status(400).json({ message: 'Quiz ID and answers are required.' });
    }

    try {
        const correctAnswersQuery = `
            SELECT ques_id, o_id as correct_o_id 
            FROM Options 
            WHERE ques_id IN (SELECT ques_id FROM Question WHERE q_id = ?) AND is_correct = TRUE
        `;
        const [correctAnswersRows] = await connection.execute(correctAnswersQuery, [quizId]);
        const correctAnswersMap = new Map(correctAnswersRows.map(row => [row.ques_id, row.correct_o_id]));

        let score = 0;
        let totalQuestions = correctAnswersMap.size;
        
        for (const ques_id in answers) {
            if (answers[ques_id] === correctAnswersMap.get(parseInt(ques_id))) {
                score++;
            }
        }
        const finalScore = Math.round((score / totalQuestions) * 100);

        const upsertResultQuery = `
            INSERT INTO Result (u_id, q_id, score, time_taken, timestamp) 
            VALUES (?, ?, ?, ?, NOW())
            ON DUPLICATE KEY UPDATE score = VALUES(score), time_taken = VALUES(time_taken), timestamp = NOW()
        `;
        await connection.execute(upsertResultQuery, [u_id, quizId, finalScore, time_taken]); 

        const questionsQuery = 'SELECT ques_id, text, explanation FROM Question WHERE q_id = ?';
        const [questions] = await connection.execute(questionsQuery, [quizId]);

        const optionsQuery = `
            SELECT ques_id, o_id, text, is_correct 
            FROM Options 
            WHERE ques_id IN (SELECT ques_id FROM Question WHERE q_id = ?)
        `;
        const [options] = await connection.execute(optionsQuery, [quizId]);
        
        const reviewData = questions.map(q => {
            const questionOptions = options.filter(o => o.ques_id === q.ques_id);
            const correctOption = questionOptions.find(o => o.is_correct);
            return {
                ...q,
                options: questionOptions,
                userAnswerId: answers[q.ques_id] || null,
                correctAnswerId: correctOption ? correctOption.o_id : null
            };
        });

        res.status(201).json({ 
            message: 'Quiz submitted successfully!', 
            score: finalScore,
            review: reviewData 
        });

    } catch (error) {
        console.error('Error submitting quiz results:', error);
        res.status(500).json({ message: 'Error submitting quiz.' });
    }
});

// --- ADMIN ROUTES ---

// POST /api/admin/quizzes - Create a new quiz
app.post('/api/admin/quizzes', authenticateToken, isAdmin, async (req, res) => {
    const { name, category, difficulty } = req.body;
    if (!name || !category || !difficulty) {
        return res.status(400).json({ message: 'Name, category, and difficulty are required.' });
    }
    try {
        const query = 'INSERT INTO Quiz (name, category, difficulty, time) VALUES (?, ?, ?, NOW())';
        const [result] = await connection.execute(query, [name, category, difficulty]);
        
        res.status(201).json({ message: 'Quiz created successfully', quizId: result.insertId });
    } catch (error) {
        console.error('Error creating quiz:', error);
        res.status(500).json({ message: 'Error creating quiz' });
    }
});

// POST /api/admin/questions - Add a question with options to a quiz
app.post('/api/admin/questions', authenticateToken, isAdmin, async (req, res) => {
    const { quizId, text, marks, options, explanation } = req.body; 
    if (!quizId || !text || !marks || !options || options.length < 4) {
        return res.status(400).json({ message: 'Quiz ID, text, marks, and at least 4 options are required.' });
    }
    const correctOption = options.find(o => o.is_correct);
    if (!correctOption) {
        return res.status(400).json({ message: 'One option must be marked as correct.' });
    }

    const dbConnection = await connection.getConnection();
    try {
        await dbConnection.beginTransaction();

        const questionQuery = 'INSERT INTO Question (q_id, text, marks, explanation) VALUES (?, ?, ?, ?)';
        const [questionResult] = await dbConnection.execute(questionQuery, [quizId, text, marks, explanation]);
        const newQuestionId = questionResult.insertId;

        const optionsQuery = 'INSERT INTO Options (ques_id, text, is_correct) VALUES ?';
        const optionsValues = options.map(opt => [newQuestionId, opt.text, opt.is_correct]);
        await dbConnection.query(optionsQuery, [optionsValues]);

        await dbConnection.commit();
        res.status(201).json({ message: 'Question and options added successfully', questionId: newQuestionId });

    } catch (error) {
        await dbConnection.rollback();
        console.error('Error adding question:', error);
        res.status(500).json({ message: 'Error adding question' });
    } finally {
        dbConnection.release();
    }
});

// DELETE /api/admin/quizzes/:quizId - Delete a quiz
app.delete('/api/admin/quizzes/:quizId', authenticateToken, isAdmin, async (req, res) => {
    const { quizId } = req.params;
    try {
        const query = 'DELETE FROM Quiz WHERE q_id = ?';
        const [result] = await connection.execute(query, [quizId]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Quiz not found.' });
        }

        res.status(200).json({ message: 'Quiz deleted successfully.' });
    } catch (error) {
        console.error('Error deleting quiz:', error);
        res.status(500).json({ message: 'Error deleting quiz' });
    }
});

// --- START SERVER ---
app.listen(port, async () => {
    await connectToDatabase();
    console.log(`Testify server running at http://localhost:${port}`);
});
