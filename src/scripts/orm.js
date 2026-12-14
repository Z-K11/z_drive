import { prisma } from '../config/prisma.js';

const createUser = async ({ email, password, f_name, l_name }) => {
  const user = await prisma.user.create({
    data: {
      email,
      password,
      f_name,
      l_name: l_name || null,
      folders: {
        create: {
          name: 'root',
        },
      },
    },
  });
  if (user) {
    return { ok: true, user: user };
  }
  return {
    ok: false,
  };
};

const getUser = async (username) => {
  const user = await prisma.user.findFirst({
    where: { email: username },
  });
  return user;
};

const getById = async (userId) => {
  const user = await prisma.user.findFirst({
    where: { id: userId },
  });
  return user;
};

export { createUser, getUser, getById };
