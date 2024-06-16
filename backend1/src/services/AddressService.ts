import { Repository } from "typeorm";
import { AppDataSource } from "../data-source";
import { Address } from "../entity/Address";
import logger from "../middleware/logger";
import { getUserById } from "./UserService";

const addressRepository: Repository<Address> = AppDataSource.getRepository(Address);

const createAddress = async (userId: number, addressData: Partial<Address>): Promise<Address> => {
    try {
        const user = await getUserById(userId);

        if (!user) {
            logger.error(`User with ID: ${userId} not found`);
            throw new Error(`User with ID: ${userId} not found`);
        }

        const address = addressRepository.create({ ...addressData, user });
        const savedAddress = await addressRepository.save(address);
        logger.info(`Created new address with ID: ${savedAddress.id} for user ID: ${userId}`);
        return savedAddress;
    } catch (error) {
        logger.error(`Error in createAddress: ${error.message}`);
        throw new Error(`Error in createAddress: ${error.message}`);
    }
};

const getAddresses = async (userId: number): Promise<Address[]> => {
    try {
        const addresses = await addressRepository.find({ where: { user: { id: userId } } });
        logger.info(`Returned ${addresses.length} addresses for user ID: ${userId}`);
        return addresses;
    } catch (error) {
        logger.error(`Error in getAddresses: ${error.message}`);
        throw new Error(`Error in getAddresses: ${error.message}`);
    }
};

const updateAddress = async (addressId: number, addressData: Partial<Address>): Promise<Address> => {
    try {
        const address = await addressRepository.findOne({ where: { id: addressId } });

        if (!address) {
            logger.error(`Address with ID: ${addressId} not found`);
            throw new Error(`Address with ID: ${addressId} not found`);
        }

        Object.assign(address, addressData);
        const updatedAddress = await addressRepository.save(address);
        logger.info(`Updated address with ID: ${updatedAddress.id}`);
        return updatedAddress;
    } catch (error) {
        logger.error(`Error in updateAddress: ${error.message}`);
        throw new Error(`Error in updateAddress: ${error.message}`);
    }
};

const deleteAddress = async (addressId: number): Promise<void> => {
    try {
        const address = await addressRepository.findOne({ where: { id: addressId } });

        if (!address) {
            logger.warn(`Address with ID: ${addressId} not found for deletion`);
            throw new Error(`Address with ID: ${addressId} not found`);
        }

        await addressRepository.remove(address);
        logger.info(`Deleted address with ID: ${addressId}`);
    } catch (error) {
        logger.error(`Error in deleteAddress: ${error.message}`);
        throw new Error(`Error in deleteAddress: ${error.message}`);
    }
};

export {
    createAddress,
    getAddresses,
    updateAddress,  
    deleteAddress
};
