import ContactStoreItem from "../../molecules/ContactStoreItem/ContactStoreItem"

function ContactStore() {
    return (
        <div className="border flex flex-col md:flex-row">
            <div className=" border-t md:border-t-0 md:border-r md:!p-15 !p-8 flex justify-center items-center ">
                <ContactStoreItem>01</ContactStoreItem>
            </div>
            <div className=" border-t md:border-t-0 md:border-r md:!p-15 !p-8 flex justify-center items-center">
                <ContactStoreItem>02</ContactStoreItem>
            </div>
            <div className=" border-t md:border-t-0  md:!p-15 !p-8 flex justify-center items-center">
                <ContactStoreItem>03</ContactStoreItem>
            </div>
        </div>
    )
}
export default ContactStore