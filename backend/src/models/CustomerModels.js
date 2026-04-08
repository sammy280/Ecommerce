const db = require('../config/db');

exports.getAll = async() => {
	const [rows] = await db.query('select * from customers');
	return rows;
};

exports.getCustomerById = async(customers_id) => {
	const [rows] = await db.query('select * from  customers where customers_id = ?', [customers_id]);
	return rows;
};

exports.createCustomer = async(data) => {
	const [rows] = await db.query('insert into customers(name,email,phone) values(?,?,?)',
		[data.name, data.email, data.phone]);
	return rows;
};

exports.updateCustomer = async(customers_id, data) =>{
	const [result] = await db.query('update customers SET ? where customers_id = ?', [customers_id, data] );
	return result;

};

exports.deleteCustomer = async(customers_id) => {
	const [result] = await db.query('delete from customers where customers_id = ?',
		[customers_id]);
};