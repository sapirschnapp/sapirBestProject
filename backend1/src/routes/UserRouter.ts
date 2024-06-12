import { Router } from 'express';
import {
  registerUserHandler,
  loginUserHandler,
  getUsersHandler,
  getUserByIdHandler,
  updateUserHandler,
  deleteUserHandler,
  getUserWishlistHandler,
  addUserWishlistHandler,
  removeProductFromWishlistHandler,
  getCreditCardsHandler,
  createCreditCardHandler,
  deleteCreditCardHandler,
  getOrdersByUserIdHandler,
  createAddressHandler,
  getAddressesHandler,
  deleteAddressHandler, 
  updateAddressHandler,
  updateCreditCardHandler,
} from '../controllers/UserController';
import authenticateToken from '../middleware/authenticateToken';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management
 */


/**
 * @swagger
 * /users/{userId}/orders:
 *   get:
 *     summary: Get all orders for a user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The user ID
 *     responses:
 *       200:
 *         description: List of user's orders
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Orders not found
 *       500:
 *         description: Internal server error
 */
router.get('/:userId/orders', authenticateToken, getOrdersByUserIdHandler);

// Credit card routes
/**
 * @swagger
 * /users/{userId}/credit-cards:
 *   post:
 *     tags:
 *       - Credit Cards
 *     summary: Create a credit card for a user
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cardNumber:
 *                 type: string
 *                 example: "1234-5678-9012-3456"
 *               cardHolderName:
 *                 type: string
 *                 example: "John Doe"
 *               expiryDate:
 *                 type: string
 *                 example: "12/25"
 *               cvv:
 *                 type: string
 *                 example: "123"
 *     responses:
 *       201:
 *         description: Credit card created successfully
 *       500:
 *         description: Error creating credit card
 */
router.post('/:userId/credit-cards', createCreditCardHandler);

/**
 * @swagger
 * /users/{userId}/creditcards/{cardId}:
 *   put:
 *     summary: Update a credit card by ID
 *     tags:
 *       - Credit Cards
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *       - in: path
 *         name: cardId
 *         schema:
 *           type: integer
 *         required: true
 *         description: Credit Card ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cardNumber:
 *                 type: string
 *               cardHolderName:
 *                 type: string
 *               expiryDate:
 *                 type: string
 *               cvv:
 *                 type: string
 *     responses:
 *       200:
 *         description: Credit card updated
 *       500:
 *         description: Internal server error
 */
router.put('/:userId/creditcards/:cardId', updateCreditCardHandler);

/**
 * @swagger
 * /users/{userId}/credit-cards:
 *   get:
 *     tags:
 *       - Credit Cards
 *     summary: Get all credit cards for a user
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *     responses:
 *       200:
 *         description: List of credit cards
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   cardNumber:
 *                     type: string
 *                   cardHolderName:
 *                     type: string
 *                   expiryDate:
 *                     type: string
 *       500:
 *         description: Error fetching credit cards
 */
router.get('/:userId/credit-cards', getCreditCardsHandler);

/**
 * @swagger
 * /users/{cardId}/credit-cards:
 *   delete:
 *     summary: Delete a credit card by ID
 *     tags:
 *       - Credit Cards
 *     parameters:
 *       - in: path
 *         name: cardId
 *         schema:
 *           type: integer
 *         required: true
 *         description: Credit Card ID
 *     responses:
 *       204:
 *         description: Credit card deleted
 *       500:
 *         description: Internal server error
 */
router.delete('/:cardId/credit-cards', deleteCreditCardHandler);
//Address routes
/**
 * @swagger
 * /users/{userId}/addresses:
 *   post:
 *     tags:
 *       - Addresses
 *     summary: Create an address for a user
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               street:
 *                 type: string
 *                 example: "123 Elm St"
 *               city:
 *                 type: string
 *                 example: "Anytown"
 *               country:
 *                 type: string
 *                 example: "USA"
 *               postCode:
 *                 type: string
 *                 example: "12345"
 *     responses:
 *       201:
 *         description: Address created successfully
 *       500:
 *         description: Error creating address
 */
router.post('/:userId/addresses', createAddressHandler);

/**
 * @swagger
 * /users/{userId}/addresses/{addressId}:
 *   put:
 *     summary: Update an address by ID
 *     tags:
 *       - Addresses
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *       - in: path
 *         name: addressId
 *         schema:
 *           type: integer
 *         required: true
 *         description: Address ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               street:
 *                 type: string
 *               city:
 *                 type: string
 *               country:
 *                 type: string
 *               postcode:
 *                 type: string
 *     responses:
 *       200:
 *         description: Address updated
 *       500:
 *         description: Internal server error
 */
router.put('/:userId/addresses/:addressId', updateAddressHandler);

/**
 * @swagger
 * /users/{userId}/addresses:
 *   get:
 *     tags:
 *       - Addresses
 *     summary: Get all addresses for a user
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *     responses:
 *       200:
 *         description: List of addresses
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   street:
 *                     type: string
 *                   city:
 *                     type: string
 *                   country:
 *                     type: string
 *                   postCode:
 *                     type: string
 *       500:
 *         description: Error fetching addresses
 */
router.get('/:userId/addresses', getAddressesHandler);

/**
 * @swagger
 * /users/{userId}/addresses/{addressId}:
 *   delete:
 *     summary: Delete an address by ID
 *     tags:
 *       - Addresses
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *       - in: path
 *         name: addressId
 *         schema:
 *           type: integer
 *         required: true
 *         description: Address ID
 *     responses:
 *       204:
 *         description: Address deleted
 *       500:
 *         description: Internal server error
 */
router.delete('/:userId/addresses/:addressId', deleteAddressHandler);

// Wishlist routes

/**
 * @swagger
 * /users/{id}/wishlist:
 *   post:
 *     summary: Add a product to the user's wishlist
 *     tags:
 *       - Wishlist
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: integer
 *                 description: The ID of the product to add to the wishlist
 *                 example: 1
 *     responses:
 *       200:
 *         description: Product added to wishlist successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.post('/:id/wishlist', authenticateToken, addUserWishlistHandler);

/**
 * @swagger
 * /users/{id}/wishlist:
 *   get:
 *     summary: Get user's wishlist by user ID
 *     tags:
 *       - Wishlist
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The user ID
 *     responses:
 *       200:
 *         description: User's wishlist fetched successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
router.get('/:id/wishlist', authenticateToken, getUserWishlistHandler);

/**
 * @swagger
 * /users/{userId}/wishlist/{productId}:
 *   delete:
 *     tags:
 *       - Wishlist
 *     summary: Remove a product from user's wishlist
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *       - in: path
 *         name: productId
 *         schema:
 *           type: integer
 *         required: true
 *         description: Product ID
 *     responses:
 *       204:
 *         description: Product removed from wishlist
 *       404:
 *         description: User or product not found
 *       500:
 *         description: Error removing product from wishlist
 */
router.delete('/:userId/wishlist/:productId', removeProductFromWishlistHandler);

// User routes
/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: "John"
 *               lastName:
 *                 type: string
 *                 example: "Doe"
 *               age:
 *                 type: integer
 *                 example: 30
 *               email:
 *                 type: string
 *                 example: "john.doe@example.com"
 *               password:
 *                 type: string
 *                 example: "password123"
 *               phone:
 *                 type: string
 *                 example: "123-456-7890"
 *     responses:
 *       201:
 *         description: User registered successfully
 *       500:
 *         description: Internal server error
 */
router.post('/register', registerUserHandler);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Login a user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: "john.doe@example.com"
 *               password:
 *                 type: string
 *                 example: "password123"
 *     responses:
 *       200:
 *         description: User logged in successfully
 *       401:
 *         description: Invalid credentials
 *       500:
 *         description: Internal server error
 */
router.post('/login', loginUserHandler);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: A list of users
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get('/', authenticateToken, getUsersHandler);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The user ID
 *     responses:
 *       200:
 *         description: User found
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
router.get('/:id', authenticateToken, getUserByIdHandler);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Update user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The user ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: "John"
 *               lastName:
 *                 type: string
 *                 example: "Doe"
 *               age:
 *                 type: integer
 *                 example: 30
 *               email:
 *                 type: string
 *                 example: "john.doe@example.com"
 *               password:
 *                 type: string
 *                 example: "password123"
 *               phone:
 *                 type: string
 *                 example: "123-456-7890"
 *     responses:
 *       200:
 *         description: User updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
router.put('/:id', authenticateToken, updateUserHandler);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The user ID
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
router.delete('/:id', authenticateToken, deleteUserHandler);

export default router;
