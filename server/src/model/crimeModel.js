import { query } from '../../boilerplate/db/index.js';

// eslint-disable-next-line import/prefer-default-export
export const getCriminalsDB = async () => {
  const { rows } = await query(`
    SELECT 
    cr.pid,
    cr.img,
    cr.name,
    cr.birthyear,
    c.crimecategory,
    cr.description,
    cr.voiceclip
    FROM criminals cr
    JOIN crime c ON cr.pid = c.pid
    ORDER BY cr.pid ASC;`);
  return rows;
};
export const addCriminalDB = async (
  img,
  name,
  birthyear,
  crimecategory,
  description,
  voiceclip,
) => {
  const { rows } = await query(
    `WITH new_criminal AS (
      INSERT INTO criminals (img, name, birthyear, description, voiceclip)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING pid
    )
    INSERT INTO crime (pid, crimecategory)
    VALUES ((SELECT pid FROM new_criminal), $6)
    RETURNING (SELECT pid FROM new_criminal)`,
    [img, name, birthyear, crimecategory, description, voiceclip],
  );
  return rows[0];
};
export const removeCriminalDB = async (id) => {
  await query('DELETE FROM crime WHERE pid = $1', [id]);
  await query('DELETE FROM criminals WHERE pid = $1', [id]);
};
