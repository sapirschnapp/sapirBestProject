// src/services/CreditCardService.ts
import { Repository } from "typeorm";
import { AppDataSource } from "../data-source";
import { CreditCard } from "../entity/CreditCard";
import logger from "../middleware/logger";
import { getUserById } from "./UserService";

const creditCardRepository: Repository<CreditCard> = AppDataSource.getRepository(CreditCard);

const createCreditCard = async (userId: number, cardData: Partial<CreditCard>): Promise<CreditCard> => {
    const user = await getUserById(userId);
    const creditCard = creditCardRepository.create({ ...cardData, user });
    const savedCreditCard = await creditCardRepository.save(creditCard);
    logger.info(`Created new credit card with ID: ${savedCreditCard.id} for user ID: ${userId}`);
    return savedCreditCard;
};

const getCreditCards = async (userId: number): Promise<CreditCard[]> => {
    try {
        const creditCards = await creditCardRepository.find({ where: { user: { id: userId } } });
        logger.info(`Returned ${creditCards.length} credit cards for user ID: ${userId}`);
        return creditCards;
    } catch (error) {
        logger.error(`Error in getCreditCards: ${error.message}`);
        throw new Error(`Error in getCreditCards: ${error.message}`);
    }
};


const updateCreditCard = async (cardId: number, cardData: Partial<CreditCard>): Promise<CreditCard | null> => {
    try {
        const creditCard = await creditCardRepository.findOne({ where: { id: cardId } });

        if (!creditCard) {
            logger.warn(`Credit card with ID: ${cardId} not found for update`);
            throw new Error(`Credit card with ID: ${cardId} not found`);
        }

        Object.assign(creditCard, cardData);
        const updatedCreditCard = await creditCardRepository.save(creditCard);
        logger.info(`Updated credit card with ID: ${cardId}`);
        return updatedCreditCard;
    } catch (error) {
        logger.error(`Error in updateCreditCard: ${error.message}`);
        throw new Error(`Error in updateCreditCard: ${error.message}`);
    }
};

const deleteCreditCard = async (cardId: number): Promise<void> => {
    try {
        const creditCard = await creditCardRepository.findOne({ where: { id: cardId } });

        if (!creditCard) {
            logger.warn(`Credit card with ID: ${cardId} not found for deletion`);
            throw new Error(`Credit card with ID: ${cardId} not found`);
        }

        await creditCardRepository.remove(creditCard);
        logger.info(`Deleted credit card with ID: ${cardId}`);
    } catch (error) {
        logger.error(`Error in deleteCreditCard: ${error.message}`);
        throw new Error(`Error in deleteCreditCard: ${error.message}`);
    }
};

export {
    createCreditCard,
    getCreditCards,
    updateCreditCard,
    deleteCreditCard
};
