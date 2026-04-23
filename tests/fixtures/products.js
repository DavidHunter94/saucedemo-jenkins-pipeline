/**
 * SauceDemo product catalog data.
 * Used for assertions and data-driven add-to-cart tests.
 */

const PRODUCTS = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: 29.99,
    addToCartId: 'add-to-cart-sauce-labs-backpack',
    removeId: 'remove-sauce-labs-backpack',
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    price: 9.99,
    addToCartId: 'add-to-cart-sauce-labs-bike-light',
    removeId: 'remove-sauce-labs-bike-light',
  },
  boltTshirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    price: 15.99,
    addToCartId: 'add-to-cart-sauce-labs-bolt-t-shirt',
    removeId: 'remove-sauce-labs-bolt-t-shirt',
  },
  fleeceJacket: {
    name: 'Sauce Labs Fleece Jacket',
    price: 49.99,
    addToCartId: 'add-to-cart-sauce-labs-fleece-jacket',
    removeId: 'remove-sauce-labs-fleece-jacket',
  },
  onesie: {
    name: 'Sauce Labs Onesie',
    price: 7.99,
    addToCartId: 'add-to-cart-sauce-labs-onesie',
    removeId: 'remove-sauce-labs-onesie',
  },
  redTshirt: {
    name: 'Test.allTheThings() T-Shirt (Red)',
    price: 15.99,
    addToCartId: 'add-to-cart-test.allthethings()-t-shirt-(red)',
    removeId: 'remove-test.allthethings()-t-shirt-(red)',
  },
};

/**
 * Valid customer data for checkout information step.
 */
const CHECKOUT_CUSTOMER = {
  firstName: 'David',
  lastName: 'Martinez',
  postalCode: '68000',
};

module.exports = {
  PRODUCTS,
  CHECKOUT_CUSTOMER,
};