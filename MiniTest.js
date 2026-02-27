let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true},
    { id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true},
    { id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false},
    { id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true},
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true},
]
function findProductById(id) {
  const product = products.find(p => p.id === id);
  if (product) {
    console.log("Kết quả tra cứu sản phẩm");
    console.log(product);
  } else {
    console.log("Không tìm thấy sản phẩm");
  }
}
function checkPriceIntegrity() {
  const pValid = products.every(p => p.price > 0);
  console.log("Kiểm tra tính toàn vẹn dữ liệu");
  console.log(pValid? "Dữ liệu bảng giá hợp lệ": "Phát hiện sản phẩm chưa cập nhật giá");
}
findProductById("P03");
checkPriceIntegrity();
