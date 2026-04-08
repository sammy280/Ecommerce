const db = require('../config/db');

exports.getProductById = async(id) => {
	const [rows] = await db.query('select * from products where getProductById =?', [getProductById]);
	return rows;

};
exports.createProducts = async(data) => {
	const [rows] = await db.query('insert into products(product_name, price, quantity, category) values(?,?,?,?)',
		[data.product_name, data.price, data.quantity, data.category]);
	return rows;
};
exports.updateProducts = async(id, data) => {
	const [result] = await db.query('update products set ? where id = ?', [id, data]);
	return result;
};

exports.deleteProducts = async(id) => {
const [result] = await db.query('delete from products where id = ?', [id]);
return result;

};