var express = require('express');
var app = express();

var path = require('path');
var application_root = __dirname;
app.use(express.static(path.join(application_root, 'public')));

var bp = require('body-parser');
app.use(bp.json());
app.use(bp.urlencoded({ extended: true }));

var Product = require('./public/js/Product.js');
var prod = new Product();
prod.id = 1;
prod.name = "Mouse";
prod.category = "Hardware";
prod.price = 2500;
var products = [prod];

// Retrireving all products
app.get('/api/products', function (req, res) {
	return res.send(products);
});

// Retrieving a single product by id
app.get('/api/products/:id', function (req, res) {
	var pid = req.params.id;
	const product = products.find(prod => prod.id == pid);
	if (!product) {
		console.log("Product Id not found");
		response.statusCode = 404;
		return res.send({ errorMsg: "Product Id not found" });
	}
	else {
		console.log("Product found");
		return response.send(product);
	}
});
// Inserting a product
app.post('/api/products', function (req, res) {
	var prod = new Product();
	prod.id = req.body.id;
	prod.name = req.body.name;
	prod.category = req.body.category;
	prod.price = req.body.price;
	products.push(prod);
	console.log("New product added");
	return res.send(products);
});

var port = 1234;
app.listen(port);
console.log('Server running on port ' + port + '...');