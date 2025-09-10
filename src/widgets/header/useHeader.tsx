"use client";
import { getCartItems } from "@/src/lib/cart";
import { getAllCategories } from "@/src/lib/utils";
import { getUserWishlist } from "@/src/lib/wishlist";
import { useStore } from "@/src/store/useAppStore";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type React from "react";
import { useEffect, useRef, useState } from "react";

export function useHeader(menuList: any, serverChannel: any) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isMobileSignInOpen, setIsMobileSignInOpen] = useState(false);
  const [isSignUpDialogOpen, setIsSignUpDialogOpen] = useState(false);
  const menuItems = useStore((s) => s.menuItems);
  const setMenuItems = useStore((s) => s.setMenuItems);
  const setAllCategory = useStore((s) => s.setAllCategory);
  const isSignInDialogOpen = useStore((s) => s.isSignInDialogOpen);
  const setIsSignInDialogOpen = useStore((s) => s.setIsSignInDialogOpen);
  const userDetails = useStore((state) => state.userDetails);
  const cartDetails = useStore((state) => state.cartDetails);
  const selectedLocale = useStore((state) => state.selectedLocale);
  const selectedCurrency = useStore((state) => state.selectedCurrency);
  const setCartDetails = useStore((state) => state.setCartDetails);
  const [isForgotPasswordDialogOpen, setIsForgotPasswordDialogOpen] =
    useState(false);
  const [isRestPasswordDialogOpen, setIsResetPasswordDialogOpen] =
    useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const channel = useStore((s) => s.channel);
  const setChannel = useStore((s) => s.setChannel);
  const setSelectedLocale = useStore((s) => s.setSelectedLocale);
  const setSelectedCurrency = useStore((s) => s.setSelectedCurrency);
  const setWishlist = useStore((state) => state.setWishlist);
  const wishlist = useStore((state) => state.wishlist);
  const [isMyAccountOpen, setIsMyAccountOpen] = useState(false)

  const navLinks = [
    { name: "Dog", href: "/dog" },
    { name: "Cat", href: "/cat" },
    { name: "Small Pet", href: "/small-pet" },
    { name: "Fish", href: "/fish" },
    { name: "Bird", href: "/bird" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  const headerFetchWishList = async (userId: string) => {
    try {
      const res = await getUserWishlist(userId, selectedCurrency?.code, selectedLocale);
      if (res?.status[0].code === "200") {
        setWishlist(res?.response.User);
      }
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    }
  };

  useEffect(() => {
    if (userDetails?.userId && userDetails?.userId !== '') {

      const cartDetails = getCartItems(userDetails?.userId, selectedCurrency?.code, selectedLocale);
      cartDetails.then((data) => {
        if (data?.response?.Cart) {
          setCartDetails(data?.response?.Cart);
        }
      }).catch((error) => {
        console.error("Error fetching cart items:", error);
      });

      headerFetchWishList(userDetails?.userId);
    }
  }, [userDetails])

  useEffect(() => {
    const resetToken = searchParams.get("reset-password");
    if (resetToken) {
      setIsResetPasswordDialogOpen(true);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!isRestPasswordDialogOpen) {
      // If the dialog is closed, we remove the query param from the URL
      if (searchParams.get("reset-password")) {
        router.replace(pathname);
      }
    }
  }, [isRestPasswordDialogOpen]);

  const fetchAllCategory = async () => {
    setAllCategory(await getAllCategories(serverChannel?.defaultLocale));
  };

  const channelRelatedUpdates = async () => {
    setChannel(serverChannel);
    if (!selectedLocale) {
      setSelectedLocale(serverChannel.defaultLocale);
    }
    if (!selectedCurrency?.code?.trim() || !selectedCurrency?.symbol?.trim()) {
      const currencyCode = serverChannel?.baseCurrency;
      const currencyToSet = serverChannel?.baseCurrencyId?.find(
        (item: { code: any }) => item.code === currencyCode
      );
      if (currencyToSet) {
        setSelectedCurrency({
          code: currencyToSet.code,
          symbol: currencyToSet.symbol,
        });
      }
    }
  };
  useEffect(() => {
    if (menuItems?.length === 0) {
      setMenuItems(menuList);
      fetchAllCategory();
    }
    if (!channel || Object.keys(channel).length === 0) {
      channelRelatedUpdates();
    }
  }, []);

  useEffect(() => {
    if (userDetails?.userId && userDetails?.userId !== "") {
      const cartDetails = getCartItems(
        userDetails?.userId,
        selectedCurrency?.code,
        selectedLocale
      );
      cartDetails
        .then((data) => {
          if (data?.response?.Cart) {
            setCartDetails(data?.response?.Cart);
          }
        })
        .catch((error) => {
          console.error("Error fetching cart items:", error);
        });
    }
  }, [userDetails]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        closeSearch();
      }
    };

    if (isSearchOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSearchOpen]);

  return {
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    searchRef,
    navLinks,
    handleSearch,
    closeSearch,
    isSignInOpen,
    setIsSignInOpen,
    isMobileSignInOpen,
    setIsMobileSignInOpen,
    isSignUpDialogOpen,
    setIsSignUpDialogOpen,
    isSignInDialogOpen,
    setIsSignInDialogOpen,
    isForgotPasswordDialogOpen,
    setIsForgotPasswordDialogOpen,
    isRestPasswordDialogOpen,
    setIsResetPasswordDialogOpen,
    searchParams,
    userDetails,
    cartDetails,
    headerFetchWishList,
    isMyAccountOpen, 
    setIsMyAccountOpen
  };
}
