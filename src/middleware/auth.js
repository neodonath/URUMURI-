const jwt=require('jsonwebtoken');
const {pool}=require('../config/db');
async function auth(req,res,next){
  const h=req.headers.authorization||'';
  const token=h.startsWith('Bearer ')?h.slice(7):null;
  if(!token)return res.status(401).json({error:'Please sign in.'});
  try{
    const payload=jwt.verify(token,process.env.JWT_SECRET);
    const [rows]=await pool.query('SELECT id,name,email,role,premium_until FROM users WHERE id=?',[payload.id]);
    if(!rows.length)return res.status(401).json({error:'Account no longer exists. Please sign in again.'});
    req.user=rows[0];
    next();
  }catch(e){
    if(e.name==='JsonWebTokenError'||e.name==='TokenExpiredError')return res.status(401).json({error:'Session expired. Please sign in again.'});
    next(e);
  }
}
function admin(req,res,next){if(!['admin','owner'].includes(req.user?.role))return res.status(403).json({error:'Administrator access required.'});next();}
function owner(req,res,next){if(req.user?.role!=='owner')return res.status(403).json({error:'Founder/owner access required.'});next();}
module.exports={auth,admin,owner};
