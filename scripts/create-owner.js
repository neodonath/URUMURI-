require('dotenv').config();
const readline=require('readline');
const bcrypt=require('bcryptjs');
const {pool}=require('../src/config/db');
const rl=readline.createInterface({input:process.stdin,output:process.stdout});
const ask=q=>new Promise(resolve=>rl.question(q,resolve));
(async()=>{try{
 const [owners]=await pool.query("SELECT id,email FROM users WHERE role='owner' LIMIT 1");
 if(owners.length){console.log('An owner account already exists. Owner bootstrap is disabled.');process.exitCode=1;return;}
 const name=(await ask('Founder full name: ')).trim();
 const email=(await ask('Founder email: ')).trim().toLowerCase();
 const password=await ask('Strong password (minimum 12 characters): ');
 if(name.length<2||!/^\S+@\S+\.\S+$/.test(email)||password.length<12)throw new Error('Enter a valid name, email and password of at least 12 characters.');
 const hash=await bcrypt.hash(password,12);
 try{const [r]=await pool.query('INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,?)',[name,email,hash,'owner']);console.log('Founder account created successfully. User ID: '+r.insertId);console.log('Sign in through the URUMURI website. Never share your password.');}
 catch(e){if(e.code==='ER_DUP_ENTRY')throw new Error('An owner already exists or this email is already registered.');throw e;}
 }catch(e){console.error('Owner setup failed:',e.message);process.exitCode=1;}finally{rl.close();await pool.end();}})();
