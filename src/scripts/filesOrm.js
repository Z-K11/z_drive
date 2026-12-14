import { prisma } from '../config/prisma.js';

const getCurrent = async (where) => {
  const content = await prisma.folder.findFirst({
    where,
    include: { children: true, files: true },
  });
  return content;
};

const createFolder = async (data) => {
  const folder = await prisma.folder.create({
    data,
  });
};
export { getCurrent, createFolder };
