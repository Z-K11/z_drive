import { prisma } from '../config/prisma.js';

const createUser = async ({ email, password, f_name, l_name }) => {
  const user = await prisma.user.create({
    data: {
      email,
      password,
      f_name,
      l_name: l_name || null,
    },
  });
  if (user) {
    return { ok: true, user: user };
  }
  return {
    ok: false,
  };
};

export { createUser };
