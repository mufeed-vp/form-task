import { useStore } from "@/src/store/useAppStore";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

interface UserAddress {
  addressId: string;
  companyName: string;
  firstName: string;
  lastName: string;
  emailId: string;
  addressLine1: string;
  city: string;
  country: string;
  state: string;
  zipCode: string;
  phoneNo: string;
  addressType: 'HOME' | 'OFFICE' | 'SHOP' | "OTHERS" | string; // Adjust allowed values if needed
  fromTime: string; // Format: "HH:mm"
  toTime: string;   // Format: "HH:mm"
  isDefault: boolean;
  countryCode: string;
  stateCode: string;
  userId: string;
}

export function useProfile() {
    console.log("addressssssssssssssssssssssssssssssssssssssssssssss");
    
    const selectedLocale = useStore((state) => state.selectedLocale);
    const selectedCurrency = useStore((state) => state.selectedCurrency);
    const userDetails = useStore((state) => state.userDetails);
    const userAddresses = useStore((state) => state.userAddresses);
    const setUserAddresses = useStore((state) => state.setUserAddresses);
    const setProfileTab = useStore((state) => state.setProfileTab)
    const profileTab = useStore((state) => state.profileTab)
    const [userAddress, setUserAddress] = useState<UserAddress[]>([]);
    const [openAddressCard, setOpenAddressCard] = useState<boolean>(false);
    const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
    const [isEdit, setIsEdit] = useState<boolean>(false)


    const fetchAddress = async () => {
        try {
            const res = await fetch(`${process.env.userApi}/users/findAddressByUserId/${userDetails?.userId}`,{
                method: "GET",
                headers: { "Content-Type": "application/json" }
            })

            const response = await res.json();
            if (response?.status[0].code === "200") {
                setUserAddresses(response?.response?.User)
            } else {
                toast.error(response?.status[0].message)
            }

        } catch (error) {
            toast.error("Error fetching cart")
        }
    }

    const deleteAddress = async (addressId:string) => {
        try {
            const res = await fetch(`${process.env.userApi}/users/deleteUserAddressById/${addressId}`,{
                method: "DELETE",
                headers: { "Content-Type": "application/json" }
            })

            const response = await res.json();
            if (response?.status[0].code === "200") {
                toast.success(response?.status[0].message)
                fetchAddress();
            } else {
                toast.error(response?.status[0].message)
            }

        } catch (error) {
            toast.error("Error fetching cart")
        }
    }

    const handleEditAddress = (addressId: string | null) => {
        setEditingAddressId(addressId);
    };

    useEffect(() => {
        if (profileTab === "address" && !openAddressCard && userDetails?.userId && selectedCurrency?.code && selectedLocale ) {
            fetchAddress();
        }
    }, [userDetails?.userId, selectedCurrency?.code, selectedLocale, openAddressCard, profileTab]);

    return {
        userAddress,
        setUserAddress,
        openAddressCard, 
        setOpenAddressCard,
        editingAddressId,
        handleEditAddress,
        deleteAddress,
        isEdit, 
        setIsEdit
    }
}