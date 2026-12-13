import bcrypt from 'bcryptjs';

const encryptedPass = async (pass) => {
  const hash = await bcrypt.hash(pass, 10);
  return hash;
};

const verifyHash = async (pass, hash) => {
  const password_ok = await bcrypt.compare(pass, hash);
  return password_ok;
};

export { encryptedPass, verifyHash };
