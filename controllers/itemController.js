import Item from "../models/Item.js";


export const getItems = async (req, res) => {
const items = await Item.find();
res.json(items);
};


export const getItemById = async (req, res) => {
const item = await Item.findById(req.params.id);
res.json(item);
};


export const createItem = async (req, res) => {
const newItem = new Item(req.body);
const savedItem = await newItem.save();
res.status(201).json(savedItem);
};


export const updateItem = async (req, res) => {
const updatedItem = await Item.findByIdAndUpdate(
req.params.id,
req.body,
{ new: true }
);
res.json(updatedItem);
};


export const deleteItem = async (req, res) => {
await Item.findByIdAndDelete(req.params.id);
res.json({ message: "Item deleted" });
};