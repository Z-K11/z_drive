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

const saveFile = async (data) => {
  const file = await prisma.file.create({
    data,
  });
};

const getFile = async (fileId) => {
  const file = await prisma.file.findFirst({
    where: { id: fileId },
  });
  return file;
};
export { getCurrent, createFolder, saveFile, getFile };
