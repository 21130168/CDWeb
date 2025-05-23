import React, { useState, useEffect } from "react";

function FilterPage() {
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedPriceRange, setSelectedPriceRange] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8080/api/product")
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((err) => console.error(err));
    }, []);

    useEffect(() => {
        let filtered = products;

        // Lọc category
        if (selectedCategory) {
            filtered = filtered.filter(
                (p) => p.category.category === selectedCategory
            );
        }


        // Lọc theo khoảng giá
        if (selectedPriceRange) {
            filtered = filtered.filter((p) => {
                const price = p.price;
                switch (selectedPriceRange) {
                    case "under1m":
                        return price < 1000000;
                    case "1m-2m":
                        return price >= 1000000 && price <= 2000000;
                    case "2m-3m":
                        return price > 2000000 && price <= 3000000;
                    case "above3m":
                        return price > 3000000;
                    default:
                        return true;
                }
            });
        }
        if (selectedSize) {
            filtered = filtered.filter((p) => {
                return p.sizes.some((sizeObj) => {
                    const size = sizeObj.value;
                    switch (selectedSize) {
                        case "under35":
                            return size < 35;
                        case "35-38":
                            return size >= 35 && size <= 38;
                        case "39-42":
                            return size >= 39 && size <= 42;
                        case "above42":
                            return size > 42;
                        default:
                            return true;
                    }
                });
            });
        }


        setFilteredProducts(filtered);
    }, [products, selectedCategory, selectedPriceRange, selectedSize]);

    return (
        <div style={{ display: "flex", gap: 20 }}>
            {/* Filter sidebar */}
            <div>
                <h3>Chọn danh mục</h3>
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option value="">-- Tất cả --</option>
                    <option value="Nike">Nike</option>
                    <option value="Adidas">Adidas</option>
                    <option value="Puma">Puma</option>
                </select>

                <h3>Chọn khoảng giá</h3>
                <div>
                    <label>
                        <input
                            type="radio"
                            name="priceRange"
                            value=""
                            checked={selectedPriceRange === ""}
                            onChange={(e) => setSelectedPriceRange(e.target.value)}
                            style={{marginRight: '-100px'}}
                        />
                        Tất cả giá
                    </label>
                    <br/>
                    <label>
                        <input
                            type="radio"
                            name="priceRange"
                            value="under1m"
                            checked={selectedPriceRange === "under1m"}
                            onChange={(e) => setSelectedPriceRange(e.target.value)}
                            style={{marginRight: '-100px'}}
                        />
                        Dưới 1.000.000
                    </label>
                    <br/>
                    <label>
                        <input
                            type="radio"
                            name="priceRange"
                            value="1m-2m"
                            checked={selectedPriceRange === "1m-2m"}
                            onChange={(e) => setSelectedPriceRange(e.target.value)}
                            style={{marginRight: '-100px'}}
                        />
                        1.000.000 - 2.000.000
                    </label>
                    <br/>
                    <label>
                        <input
                            type="radio"
                            name="priceRange"
                            value="2m-3m"
                            checked={selectedPriceRange === "2m-3m"}
                            onChange={(e) => setSelectedPriceRange(e.target.value)}
                            style={{marginRight: '-100px'}}
                        />
                        2.000.000 - 3.000.000
                    </label>
                    <br/>
                    <label>
                        <input
                            type="radio"
                            name="priceRange"
                            value="above3m"
                            checked={selectedPriceRange === "above3m"}
                            onChange={(e) => setSelectedPriceRange(e.target.value)}
                            style={{marginRight: '-100px'}}
                        />
                        Trên 3.000.000
                    </label>
                    <br/>

                </div>

                <h3>Chọn size</h3>
                <div>
                    <label>
                        <input
                            type="radio"
                            name="sizes"
                            value=""
                            checked={selectedSize === ""}
                            onChange={(e) => setSelectedSize(e.target.value)}
                            style={{marginRight: '-100px'}}
                        />
                        Tất cả size
                    </label>
                    <br/>

                    <label>
                        <input
                            type="radio"
                            name="sizes"
                            value="under35"
                            checked={selectedSize === "under35"}
                            onChange={(e) => setSelectedSize(e.target.value)}
                            style={{marginRight: '-100px'}}
                        />
                        Dưới 35
                    </label>
                    <br/>

                    <label>
                        <input
                            type="radio"
                            name="sizes"
                            value="35-38"
                            checked={selectedSize === "35-38"}
                            onChange={(e) => setSelectedSize(e.target.value)}
                            style={{marginRight: '-100px'}}
                        />
                        35 - 38
                    </label>
                    <br/>

                    <label>
                        <input
                            type="radio"
                            name="sizes"
                            value="39-42"
                            checked={selectedSize === "39-42"}
                            onChange={(e) => setSelectedSize(e.target.value)}
                            style={{marginRight: '-100px'}}
                        />
                        39 - 42
                    </label>
                    <br/>

                    <label>
                        <input
                            type="radio"
                            name="sizes"
                            value="above42"
                            checked={selectedSize === "above42"}
                            onChange={(e) => setSelectedSize(e.target.value)}
                            style={{marginRight: '-100px'}}
                        />
                        Trên 42
                    </label>
                    <br/>
                </div>

            </div>

            {/* Product list */}
            <div>
                <h2>Sản phẩm</h2>
                {filteredProducts.length === 0 ? (
                    <p>Không có sản phẩm phù hợp</p>
                ) : (
                    filteredProducts.map((p) => (
                        <div key={p.id} style={{marginBottom: 20}}>
                            <h4>{p.name}</h4>
                            <p>Giá: {p.price.toLocaleString()} VND</p>
                            <p>Danh mục: {p.category.category}</p>
                            <img src={p.img} alt={p.name} width={150}/>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default FilterPage;
