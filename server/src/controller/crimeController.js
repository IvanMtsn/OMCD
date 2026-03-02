import asyncHandler from 'express-async-handler';
import * as model from '../model/crimeModel.js';

// eslint-disable-next-line import/prefer-default-export
export const getCriminals = asyncHandler(async (req, res) => {
  res.status(200).json(await model.getCriminalsDB());
});
export const addCriminal = asyncHandler(async (req, res) => {
  res
    .status(200)
    .json(
      await model.addCriminalDB(
        req.body.img,
        req.body.name,
        req.body.birthyear,
        req.body.description,
        req.body.voiceclip,
        req.body.crimecategory,
      ),
    );
});
export const removeCriminal = asyncHandler(async (req, res) => {
  res.status(200).json(await model.removeCriminalDB(req.params.id));
});
