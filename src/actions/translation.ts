"use server";

import { WidgetAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";

export async function fetchTranslation(): Promise<WidgetAPI.LanguageTranslationResponse> {
  return {
    status: "success",
    message: "ok",
    data: {
      en_US: {
        general: {
          categories: "Featured Categories",
          brandedProducts: "Branded Products",
          subscribe: "Subscribe",
          home: "Home",
          noResultsFound: "No results found.",
          viewAll: "View All",
          loading: "Loading...",
          blogs: "Blogs",
          readMore: "Read More",
          viewAllBlogs: "View All Blogs",
          comingSoon: "Coming Soon !!",
          customerReviews: "Customer Reviews",
          error: "An error occurred.",
          pageNotFound: "Page Not Found",
          pageNotFoundDescription:
            "Sorry, the page you are looking for does not exist or has been moved.",
          backToHome: "Go to Home",
          clearAll: "Clear All",
          remove: "Remove",
          save: "Save",
          greetingMsg: "Hi",
          frequentlyAskedQuestions: "Frequently Asked Questions",
          continueShopping: "Continue Shopping",
          summary: "Summary",
          add: "Add",
          subtract: "Subtract",
          chooseFile: "Choose File",
          cancel: "Cancel",
          change: "Change",
          recentPosts: "Recent Posts",
          archive: "Archive",
          tags: "Tags",
          by: "By",
          enterToSearchBlogs: "Enter to search blogs...",
          stayTuned: "Stay Tuned!",
          noBlogsAvailable:
            "No blogs are available at the moment. Check back soon!",
          noBlogsFound: "No blogs found",
          contactUs: "Contact Us",
          callAnytime: "Call Anytime",
          sendEmail: "Send Email",
          getInTouchWithUs: "Get In Touch with Us",
          sendMessage: "Send Message",
          more: "More",
          yes: "Yes",
          descriptionTabTitle: "Description",
          additionalInformationTabTitle: "Additional Information",
        },
        products: {
          cart: "Add to Cart",
          updateCart: "Update Cart",
          productList: "Product List",
          categoryList: "Category List",
          quickView: "Quick View",
          featuredProducts: "Featured Products",
          popularProducts: "Popular Products",
          newArrivalProducts: "New Arrivals",
          trendingProducts: "Trending Products",
          crossSellProducts: "Cross Selling Products That You May Like",
          shopNow: "Shop Now",
          addToWishlist: "Add to Wishlist",
          updateWishlist: "Update to Wishlist",
          addingToWishlist: "Adding to wishlist...",
          updatingToWishlist: "Updating to wishlist...",
          removeFromWishlist: "Remove from Wishlist",
          inStock: "In Stock",
          outOfStock: "Out of Stock",
          gridView: "Grid View",
          listView: "List View",
          filter: "Filter",
          nowShoppingBy: "Now Shopping By",
          trendingCategories: "Trending Categories",
          isNew: "New",
          isOnSale: "Sale",
          relatedProducts: "Related Products",
          recentlyViewProducts: "Recently Viewed Products",
          noReview: "No reviews available.",
          wishlist: "Wishlist",
          printingMethods: "Printing Methods",
          printLocation: "Print Location",
          printingMethod: "Printing Method",
          upload: "Upload",
          productImage: "Product Image",
          thumbnailImage: "Thumbnail Image",
          noImageAvailable: "No image available",
          removeImage: "Remove Image",
          designItButton: "Design It",
          quote: "Add to Quote",
          updateQuote: "Update Quote",
          editDesignIt: "Edit Design",
          deleteDesignIt: "Delete Design",
          designDeleteTitle: "Are you absolutely sure?",
          designDeleteDescription:
            "This action cannot be undone. This will permanently delete your design.",
          designDeleteSuccess: "Your design deleted successfully.",
          noAdditionalInformationAvailable:
            "No Additional Information Available.",
          firstReviewMessage: "Be the first to add a review",
          buy: "Buy",
          for: "for",
          eachAnd: "each and",
          savePercentage: "save {{save}}%",
          noDesignFound: "No design found",
          popularSizes: "Popular Sizes",
          customSize: "Custom Size",
          width: "Width",
          height: "Height",
          unit: "Unit",
          min: "Min",
          max: "Max",
          recentlyOrderedItems: "Recently Ordered",
          recentlyWishlistItems: "Recently Wishlist",
          goToWishlist: "Go to Wishlist",
        },
        registration: {
          createAccount: "Create New Account",
          newCustomers: "New Customers",
          ifYouHaveAnAccount:
            "If you have an account, sign in with your email address.",
          benefits:
            "Creating an account has many benefits: check out faster, keep more than one address, track orders and more.",
        },
        login: {
          customerLogin: "Customer Login",
          registeredCustomers: "Registered Customers",
          ifYouHaveAnAccount:
            "If you have an account, sign in with your email address.",
        },
        forgotPassword: {
          forgotYourPassword: "Forgot Your Password?",
          instruction:
            "Please enter your email address below to receive a password reset link.",
        },
        customer: {
          label: {
            firstName: "First Name",
            lastName: "Last Name",
            name: "Name",
            email: "Email",
            password: "Password",
            newPassword: "New Password",
            confirmPassword: "Confirm Password",
            showPassword: "Show Password",
            createAccount: "Create An Account",
            signIn: "Sign In",
            resetMyPassword: "Reset My Password",
            setANewPassword: "Set a New Password",
            currentPassword: "Current Password",
            changeEmail: "Change Email",
            changePassword: "Change Password",
            phoneNumber: "Phone",
            companyName: "Company",
            addAllToCart: "Add All to Cart",
            shareWishlist: "Share Wishlist",
            close: "Close",
            share: "Share",
            emails: "Email addresses, separated by commas",
            message: "Message",
          },
          account: {
            myAccount: "My Account",
            dashboard: "Dashboard",
            accountInformation: "Account Information",
            address: "Address Book",
            orders: "My Orders",
            recentOrders: "Recent Orders",
            wishlist: "My Wishlist",
            myDesigns: "My Designs",
            myDesignOrders: "My Design Orders",
            subscription: "Newsletter Subscription",
            signout: "Signout",
            login: "Login",
            signup: "Signup",
            search: "Search",
            date: "Date",
            shipTo: "Ship to",
            status: "Status",
            actions: "Actions",
            last7Days: "Last 7 Days",
            last30Days: "Last 30 Days",
            lastMonth: "Last Month",
            last3Months: "Last 3 Months",
            last6Months: "Last 6 Months",
            last1Year: "Last 1 Year",
            view: "View",
            generalSubscriptionLabel: "General Subscription",
            subscriptionOption: "Subscription Option",
          },
          reviews: {
            title: "Reviews",
            postedOn: "Posted On",
            approvedStatus: "Approved",
            pendingStatus: "Pending",
            notApprovedStatus: "Rejected",
            youAreReviewingText: "You're reviewing",
            yourRatingText: "Your Rating",
            reviewedBy: "Reviewed By",
          },
          addresses: {
            title: "Addresses",
            addAddress: "ADD ADDRESS",
            addNewAddress: "Add New Address",
            editAddress: "Edit Address",
            shipping: "Shipping",
            setAsDefault: "Set As Default",
            noDefaultAddress:
              "You have not set a default billing or shipping address.",
            noAddress: "You have not set any address.",
          },
          addNewAddress: {
            title: "ADD NEW ADDRESS",
            addAddress: "ADD ADDRESS",
            streetAddress1Label: "Street Address",
            streetAddress2Label: "Street Address: Line 2",
            cityLabel: "City",
            companyLabel: "Company",
            phoneNumberLabel: "Phone Number",
            defaultBillingLabel: "Use as my default billing address",
            defaultShippingLabel: "Use as my default shipping address",
          },
        },
        cart: {
          cart: "Cart",
          shoppingCart: "Shopping Cart",
          checkout: "Proceed to Checkout",
          emptyCart: "You have no items in your shopping cart.",
          item: "Item",
          price: "Price",
          quantity: "Quantity",
          subtotal: "Subtotal",
          shipping: "Shipping",
          billing: "Billing",
          tax: "Tax",
          discount: "Discount",
          orderTotal: "Order Total",
          cartTotal: "Cart Total",
          viewCart: "View Cart",
          edit: "Edit",
          delete: "Delete",
          moveToWishlist: "Move to Wishlist",
          movingToWishlist: "Moving to Wishlist",
          clearShoppingCart: "Clear Shopping Cart",
          updateShoppingCart: "Update Shopping Cart",
          cartEstimatedShippingTax: "Estimate Shipping and Tax",
          cartEstimatedShippingTaxDescription:
            "Enter your destination to get a shipping estimate.",
          countryLabel: "Country",
          regionLabel: "State/Province",
          postalCodeLabel: "Zip/Postal Code",
          applyDiscountCode: "Apply Discount Code",
          applyDiscount: "Apply Discount",
          cancelCoupon: "Cancel Coupon",
          discountCodeLabel: "Enter Discount Code",
          exclTaxPriceTitle: "Excl. Tax",
          orderTotalExclTaxPriceTitle: "Order Total Excl. Tax",
          orderTotalInclTaxPriceTitle: "Order Total Incl. Tax",
          subTotalExclTaxPriceTitle: "Subtotal Excl. Tax",
          subTotalInclTaxPriceTitle: "Subtotal Incl. Tax",
          shippingExclTaxPriceTitle: "Shipping Excl. Tax",
          shippingInclTaxPriceTitle: "Shipping Incl. Tax",
          viewPrintingLocationData: "View Printing Locations",
        },
        checkout: {
          checkout: "Checkout",
          emailNotice: "We'll send your order confirmation here.",
          accountAfterCheckout: "You can create an account after checkout.",
          emailExists:
            "This email is already registered. Please log in to continue.",
          shippingMethod: "Shipping Method",
          paymentMethod: "Payment Method",
          shippingAddress: "Shipping Address",
          shippingAndBillingAddress: "Shipping & Billing Address",
          shippingRequired: "Please select a shipping method.",
          paymentMethodRequired: "Please select a payment method.",
          billingAndShippingAddressSame:
            "My billing and shipping address are the same",
          itemsInCart: "{items} Item(s) in Cart",
          orderCommentLabel: "Order Comment",
          placeOrder: "Place Order",
          orderSuccess: "Order Success",
          orderCancel: "Order Cancel",
          orderSuccessMessage: "Your order has been successfully placed",
          orderCancelMessage: "Payment Canceled",
          orderCancelInfo:
            "Unfortunately, your payment could not be completed and has been canceled.",
          viewOrder: "View Order",
          orderNumberInfo: "Your order number is",
          orderEmailTrackingInfo:
            "We'll email you an order confirmation with details and tracking info.",
          makeCheckPayable: "Make check payable to:",
          sendCheckTo: "Send Check to:",
          orderNotFoundMessage: "Order not found.",
          poNumberLabel: "Purchase Order Number",
        },
        quote: {
          quote: "Quote",
          myQuotes: "My Quotes",
          printQuote: "Print Quote",
          quoteCart: "Quote Cart",
          emptyQuote: "You have no items in your quote.",
          updateQuote: "Update Quote",
          clearQuote: "Clear Quote",
          submitQuote: "Submit Quote",
          approveQuote: "Approve",
          rejectQuote: "Reject",
          comment: "Comment",
          attachment: "Attach Files",
          sendMessage: "Send Message",
          communicationHistory: "Communication History",
          attachments: "Attachments",
          noQuotesFound: "No quotes found",
        },
        placeholders: {
          email: "Enter your Email",
          password: "Enter your Password",
          productSearchPlaceHolder: "Search for products...",
          country: "Select Country",
          region: "Select State/Province",
          regionTextField: "Enter State/Province",
          postalCode: "Enter Zip/Postal Code",
          emptyDropdown: "No results found",
          userProfile: "User Profile",
          uploadProfile: "Upload Profile",
          generalPlaceholder: "Enter {fieldName}",
          selectPlaceholder: "Select {fieldName}",
        },
        errors: {
          email: {
            required: "Email is required.",
            invalid: "Invalid email address.",
          },
          password: {
            required: "Password is required.",
            minLength: "Password must be at least {min} characters.",
            strength:
              "Password must contain at least {strength} of the following: lowercase letters, uppercase letters, numbers, and special characters.",
            mismatch: "Passwords do not match.",
          },
          firstName: {
            required: "First name is required.",
          },
          lastName: {
            required: "Last name is required.",
          },
          name: {
            required: "Name is required.",
          },
          message: {
            required: "Message is required.",
          },
          street: {
            required: "Street Address is required.",
          },
          city: {
            required: "City is required.",
          },
          region: {
            required: "Please Select Region.",
          },
          postcode: {
            required: "Zip/Postal Code is required.",
          },
          company: {
            required: "Company is required.",
          },
          country: {
            required: "Please Select Country.",
          },
          phoneNumber: {
            required: "Phone Number is required",
            invalid: "Invalid phone number.",
          },
          summary: {
            required: "Summary is required.",
          },
          reviewDetail: {
            required: "Review Description is required.",
          },
          rating: {
            required: "Please select one of each of the ratings above.",
          },
          nickname: {
            required: "Nickname is required.",
          },
          title: {
            required: "Title is required.",
          },
          detail: {
            required: "Detail is required.",
          },
          couponCode: {
            required: "Coupon code is required.",
          },
          general: {
            required: "This field is required.",
            maxLength: "Maximum length is {max} characters.",
            allowedFiles: "Allowed file types: {types}",
            invalidImageDimensions:
              "Invalid image dimensions. Required: {requiredWidth}x{requiredHeight}, but got: {receivedWidth}x{receivedHeight}.",
            invalidImage: "Invalid image.",
            fieldRequired: "{field} is required.",
            minRequired: "Minimum required: {min}",
            maxAllowed: "Maximum allowed: {max}",
            minNumber:
              "Please enter a number greater than {min} in this field.",
            minExceeded: "Minimum must be {min}",
            maxExceeded: "Maximum must be {max}",
          },
          shippingAddress: {
            required: "Please select a shipping address.",
          },
          billingAddress: {
            required: "Please select a billing address.",
          },
          billingAndShipping: {
            required: "Please select shipping and billing addresses.",
          },
          poNumber: {
            required: "Purchase order number is required.",
          },
        },
        messages: {
          general: {
            unexpectedError:
              "An unexpected error occurred. Please try again later.",
            restrictedActionError:
              "Please log in to continue. If you're already logged in, refresh the page and try again.",
          },
          newsletter: {
            success: "You have successfully subscribed to the newsletter.",
            error: "Subscription failed. Please try again later.",
            updateSuccess: "Newsletter subscription updated successfully.",
            updateError: "Failed to update newsletter subscription.",
          },
          contactUs: {
            success:
              "Thanks for contacting us with your comments and questions. We will respond to you very soon.",
          },
          search: {
            searchResults: "Search Results",
            searchResultsFor: "Search Results for",
            searchNoResults:
              "Stay connected to discover our exciting range of products.",
          },
          register: {
            success: "Registration successful",
          },
          login: {
            success: "Logged in successfully!",
          },
          accountVerify: {
            success: "Account verified successfully, Please login to continue!",
            error: "Unable to verify account. Please try again later.",
          },
          forgotPassword: {
            success: "Password reset link has been sent to your email.",
          },
          resetPassword: {
            success: "Password reset successful!",
          },
          accountInformation: {
            success: "Account information updated successfully!",
          },
          cart: {
            updateQuantitySuccess: "Quantity updated successfully!",
            updateQuantityError: "Failed to update quantity.",
            clearCustomerCartSuccess: "Customer cart cleared successfully!",
            clearCustomerCartError: "Failed to clear customer cart.",
            removeItemSuccess: "Item removed from successfully!",
            removeItemError: "Failed to remove item.",
            couponSuccess: "Coupon applied successfully!",
            couponError: "Failed to apply coupon.",
            removeCouponSuccess: "Coupon removed successfully!",
            removeCouponError: "Failed to remove coupon.",
            moveToWishlistSuccess:
              "The item has been successfully moved to your wishlist.",
            moveToWishlistError:
              "An error occurred while moving the item to your wishlist.",
            addToCartSuccess:
              "The item has been successfully added to your cart.",
            addToCartError:
              "An error occurred while adding the item to your cart.",
            cartItemNotFound:
              "The cart item isn't found. Verify the item and try again.",
            noQuotesAvailable:
              "No shipping options available for this address.",
            selectOptionToViewPrice:
              "Please select other required option(s) to view the price based on your entered quantity.",
            invalidQuantityFormat: "Please enter a valid number for quantity.",
            maxQuantityExceeded: "You can’t order more than {max} unit(s).",
            minQuantityRequired:
              "A minimum of {min} unit(s) is required to proceed.",
            minimumQuantityToAddToCart:
              "Please enter a quantity for at least one option before adding to cart.",
            printingRequired:
              "At least one printing method and location is required.",
            stockAvailable: "Only {qty} items available in stock.",
          },
          wishlist: {
            notLoggedIn:
              "You must be logged in to add products to your wishlist.",
            loginNow: "Log in now",
            toContinue: "to continue.",
            addToWishlistError:
              "Something went wrong while adding the product to your wishlist.",
            addToWishlistSuccess:
              "The product has been successfully added to your wishlist.",
            updateToWishlistError:
              "Something went wrong while updating the product to your wishlist.",
            updateToWishlistSuccess:
              "The product has been successfully updated to your wishlist.",
            removeFromWishlistError:
              "Something went wrong while removing the product from your wishlist.",
            emptyWishlist:
              "Looks like your wishlist is empty. Start adding your favorites!",
            emailRequired: "Email is required.",
            emailInvalid: "Invalid email(s):",
            emailLimitExceeded:
              "You have exceeded the allowed number of email addresses.",
            textLimitExceeded: "The text exceeds the allowed character limit.",
            shareWishlistSuccess:
              "Your wishlist has been successfully shared via email!",
            shareWishlistFailure:
              "Something went wrong. Unable to send the email. Please try again later.",
          },
          checkout: {
            formError: "Please fill in all required fields to proceed.",
          },
          quote: {
            addToQuoteSuccess:
              "The item has been successfully added to your quote.",
            updateQuoteSuccess:
              "The item has been successfully updated to your quote.",
            addToQuoteError:
              "An error occurred while adding the item to your quote.",
            addCommentToQuoteError:
              "An error occurred while adding the comment to your quote.",
            clearCustomerQuoteSuccess: "Customer quote cleared successfully!",
            clearCustomerQuoteError: "Failed to clear customer quote.",
            quoteItemNotFound:
              "The quote item isn't found. Verify the item and try again.",
          },
        },
        pagination: {
          prevLabel: "Previous",
          nextLabel: "Next",
          showing: "Showing",
          of: "of",
          results: "results",
          for: "for",
          resultsPerPage: "Results per page",
        },
        orderDetails: {
          order: "Order",
          reorder: "Reorder",
          printOrder: "Print Order",
          productName: "Product Name",
          sku: "SKU",
          price: "Price",
          qty: "Qty",
          subtotal: "Subtotal",
          ordered: "Ordered",
          shipped: "Shipped",
          refunded: "Refunded",
          exclTax: "Excl. Tax",
          inclTax: "Incl. Tax",
          shippingHandling: "Shipping & Handling",
          grandTotal: "Grand Total",
          tax: "Tax",
          orderInformation: "Order Information",
          shipping: "Shipping",
          address: "Address",
          billing: "Billing",
          methodInformation: "Method Information",
          payment: "Payment",
          itemsOrdered: "Items Ordered",
          invoice: "Invoice",
          invoices: "Invoices",
          shipments: "Shipments",
          shipment: "Shipment",
          refunds: "Refunds",
          qtyShipped: "Qty Shipped",
          printInvoice: "Print Invoice",
          printAllInvoices: "Print All Invoices",
          qtyInvoiced: "Qty Invoiced",
          printShipment: "Print Shipment",
          printAllShipments: "Print All Shipments",
          trackThisShipment: "Track This Shipment",
          refund: "Refund",
          printRefund: "Print Refund",
          printAllRefunds: "Print All Refunds",
          discountAmount: "Discount",
          rowTotal: "Row Total",
          aboutYourOrder: "About Your Order",
          allInvoices: "All Invoices",
          allShipments: "All Shipments",
          allRefunds: "All Refunds",
        },
        socialMediaShare: {
          facebook: {
            title: "Share on Facebook",
          },
          twitter: {
            title: "Share on Twitter",
          },
          linkedin: {
            title: "Share on LinkedIn",
          },
          whatsapp: {
            title: "Share on WhatsApp",
            message: "Check out this product:",
          },
          email: {
            title: "Share via Email",
          },
        },
      },
      fr_FR: {
        general: {
          categories: "Catégories",
          brandedProducts: "Produits de Marque",
          subscribe: "S'abonner",
          home: "Accueil",
          noResultsFound: "Aucun résultat trouvé.",
          viewAll: "Voir Tout",
          loading: "Chargement...",
          blogs: "Blogs",
          readMore: "Lire la Suite",
          viewAllBlogs: "Voir Tous les Blogs",
          comingSoon: "Bientôt Disponible !!",
          customerReviews: "Avis des Clients",
          error: "Une erreur est survenue.",
          pageNotFound: "Page Non Trouvée",
          pageNotFoundDescription:
            "Désolé, la page que vous recherchez n'existe pas ou a été déplacée.",
          backToHome: "Retour à l'Accueil",
          clearAll: "Tout Effacer",
          remove: "Supprimer",
          save: "Enregistrer",
          greetingMsg: "Bonjour",
          frequentlyAskedQuestions: "Questions Fréquemment Posées",
          continueShopping: "Continuer vos Achats",
          summary: "Résumé",
          add: "Ajouter",
          subtract: "Soustraire",
          chooseFile: "Choisir un Fichier",
          cancel: "Annuler",
          change: "Changer",
          recentPosts: "Articles Récents",
          archive: "Archives",
          tags: "Étiquettes",
          by: "Par",
          enterToSearchBlogs: "Entrez pour rechercher des blogs...",
          stayTuned: "Restez à l'Écoute !",
          noBlogsAvailable:
            "Aucun blog disponible pour le moment. Revenez bientôt !",
          noBlogsFound: "Aucun blog trouvé",
          contactUs: "Contactez-Nous",
          callAnytime: "Appelez à Tout Moment",
          sendEmail: "Envoyer un Email",
          getInTouchWithUs: "Contactez-Nous",
          sendMessage: "Envoyer un Message",
          more: "Plus",
          yes: "Oui",
          descriptionTabTitle: "Description",
          additionalInformationTabTitle: "Informations supplémentaires",
        },
        products: {
          cart: "Ajouter au Panier",
          updateCart: "Mettre à Jour le Panier",
          productList: "Liste des Produits",
          categoryList: "Liste des Catégories",
          quickView: "Aperçu Rapide",
          featuredProducts: "Produits en Vedette",
          popularProducts: "Produits Populaires",
          newArrivalProducts: "Nouveaux Arrivages",
          trendingProducts: "Produits Tendance",
          crossSellProducts: "Produits Complémentaires Que Vous Pourriez Aimer",
          shopNow: "Achetez Maintenant",
          addToWishlist: "Ajouter à la Liste de Souhaits",
          updateWishlist: "Mettre à jour la liste de souhaits",
          addingToWishlist: "Ajout à la liste de souhaits...",
          updatingToWishlist: "Mise à jour de la liste de souhaits...",
          removeFromWishlist: "Retirer de la Liste de Souhaits",
          inStock: "En Stock",
          outOfStock: "Rupture de Stock",
          gridView: "Vue en Grille",
          listView: "Vue en Liste",
          filter: "Filtrer",
          nowShoppingBy: "Maintenant en Train d'Acheter par",
          trendingCategories: "Catégories Tendance",
          isNew: "Nouveau",
          isOnSale: "En Vente",
          relatedProducts: "Produits Associés",
          recentlyViewProducts: "Produits Récemment Consultés",
          noReview: "Aucun avis disponible.",
          wishlist: "Liste de Souhaits",
          printingMethods: "Méthodes d'Impression",
          printLocation: "Emplacement d'Impression",
          printingMethod: "Méthode d'Impression",
          upload: "Télécharger",
          productImage: "Image du Produit",
          thumbnailImage: "Image Miniature",
          noImageAvailable: "Aucune image disponible",
          removeImage: "Supprimer l'Image",
          designItButton: "Personnaliser",
          quote: "Ajouter au Devis",
          updateQuote: "Mettre à jour le devis",
          editDesignIt: "Modifier le design",
          deleteDesignIt: "Supprimer le design",
          designDeleteTitle: "Êtes-vous absolument sûr ?",
          designDeleteDescription:
            "Cette action ne peut pas être annulée. Cela supprimera définitivement votre design.",
          designDeleteSuccess: "Votre design a été supprimé avec succès.",
          noAdditionalInformationAvailable:
            "Aucune Information Supplémentaire Disponible.",
          firstReviewMessage: "Soyez le premier à ajouter un avis",
          buy: "Acheter",
          for: "pour",
          eachAnd: "chacun et",
          savePercentage: "économisez {{save}}%",
          noDesignFound: "Aucun design trouvé",
          popularSizes: "Tailles Populaires",
          customSize: "Taille Personnalisée",
          width: "Largeur",
          height: "Hauteur",
          unit: "Unité",
          min: "Min",
          max: "Max",
          recentlyOrderedItems: "Commandes Récentes",
          recentlyWishlistItems: "Liste de Souhaits Récente",
          goToWishlist: "Aller à la Liste de Souhaits",
        },
        registration: {
          createAccount: "Créer un Nouveau Compte",
          newCustomers: "Nouveaux Clients",
          ifYouHaveAnAccount:
            "Si vous avez un compte, connectez-vous avec votre adresse e-mail.",
          benefits:
            "Créer un compte présente de nombreux avantages : passez à la caisse plus rapidement, conservez plusieurs adresses, suivez vos commandes et plus encore.",
        },
        login: {
          customerLogin: "Connexion Client",
          registeredCustomers: "Clients Enregistrés",
          ifYouHaveAnAccount:
            "Si vous avez un compte, connectez-vous avec votre adresse e-mail.",
        },
        forgotPassword: {
          forgotYourPassword: "Mot de Passe Oublié ?",
          instruction:
            "Veuillez entrer votre adresse e-mail ci-dessous pour recevoir un lien de réinitialisation du mot de passe.",
        },
        customer: {
          label: {
            firstName: "Prénom",
            lastName: "Nom",
            name: "Nom",
            email: "E-mail",
            password: "Mot de Passe",
            newPassword: "Nouveau Mot de Passe",
            confirmPassword: "Confirmer le Mot de Passe",
            showPassword: "Afficher le Mot de Passe",
            createAccount: "Créer un Compte",
            signIn: "Se Connecter",
            resetMyPassword: "Réinitialiser Mon Mot de Passe",
            setANewPassword: "Définir un Nouveau Mot de Passe",
            currentPassword: "Mot de Passe Actuel",
            changeEmail: "Changer d'E-mail",
            changePassword: "Changer de Mot de Passe",
            phoneNumber: "Téléphone",
            companyName: "Société",
            addAllToCart: "Tout Ajouter au Panier",
            shareWishlist: "Partager la Liste de Souhaits",
            close: "Fermer",
            share: "Partager",
            emails: "Adresses e-mail, séparées par des virgules",
            message: "Message",
          },
          account: {
            myAccount: "Mon Compte",
            dashboard: "Tableau de Bord",
            accountInformation: "Informations sur le Compte",
            address: "Carnet d'Adresses",
            orders: "Mes Commandes",
            recentOrders: "Commandes Récentes",
            wishlist: "Ma Liste de Souhaits",
            myDesigns: "Mes Designs",
            myDesignOrders: "Mes Commandes de Design",
            subscription: "Abonnement à la Newsletter",
            signout: "Se Déconnecter",
            login: "Connexion",
            signup: "S'inscrire",
            search: "Recherche",
            date: "Date",
            shipTo: "Expédier à",
            status: "Statut",
            actions: "Actions",
            last7Days: "Derniers 7 Jours",
            last30Days: "Derniers 30 Jours",
            lastMonth: "Dernier Mois",
            last3Months: "Derniers 3 Mois",
            last6Months: "Derniers 6 Mois",
            last1Year: "Dernière Année",
            view: "Voir",
            generalSubscriptionLabel: "Abonnement Général",
            subscriptionOption: "Option d'Abonnement",
          },
          reviews: {
            title: "Avis",
            postedOn: "Publié Le",
            approvedStatus: "Approuvé",
            pendingStatus: "En Attente",
            notApprovedStatus: "Rejeté",
            youAreReviewingText: "Vous êtes en train de revoir",
            yourRatingText: "Votre Évaluation",
            reviewedBy: "Évalué Par",
          },
          addresses: {
            title: "Adresses",
            addAddress: "AJOUTER UNE ADRESSE",
            addNewAddress: "Ajouter une Nouvelle Adresse",
            editAddress: "Modifier l'Adresse",
            shipping: "Expédition",
            setAsDefault: "Définir Comme Par Défaut",
            noDefaultAddress:
              "You have not set a default billing or shipping address.",
            noAddress: "You have not set any address.",
          },
          addNewAddress: {
            title: "AJOUTER UNE NOUVELLE ADRESSE",
            addAddress: "AJOUTER UNE ADRESSE",
            streetAddress1Label: "Adresse",
            streetAddress2Label: "Adresse : Ligne 2",
            cityLabel: "Ville",
            companyLabel: "Société",
            phoneNumberLabel: "Numéro de Téléphone",
            defaultBillingLabel:
              "Utiliser comme mon adresse de facturation par défaut",
            defaultShippingLabel:
              "Utiliser comme mon adresse d'expédition par défaut",
          },
        },
        cart: {
          cart: "Panier",
          shoppingCart: "Panier d'Achats",
          checkout: "Procéder au Paiement",
          emptyCart: "Vous n'avez aucun article dans votre panier.",
          item: "Article",
          price: "Prix",
          quantity: "Quantité",
          subtotal: "Sous-Total",
          shipping: "Expédition",
          billing: "Facturation",
          tax: "Taxe",
          discount: "Remise",
          orderTotal: "Total de la Commande",
          cartTotal: "Total du Panier",
          viewCart: "Voir le Panier",
          edit: "Modifier",
          delete: "Supprimer",
          moveToWishlist: "Déplacer vers la Liste de Souhaits",
          movingToWishlist: "Déplacement vers la liste de souhaits",
          clearShoppingCart: "Vider le Panier",
          updateShoppingCart: "Mettre à Jour le Panier",
          cartEstimatedShippingTax: "Estimer l'Expédition et la Taxe",
          cartEstimatedShippingTaxDescription:
            "Entrez votre destination pour obtenir une estimation des frais d'expédition.",
          countryLabel: "Pays",
          regionLabel: "État/Province",
          postalCodeLabel: "Code Postal",
          applyDiscountCode: "Appliquer le Code de Remise",
          applyDiscount: "Appliquer la Remise",
          cancelCoupon: "Annuler le Coupon",
          discountCodeLabel: "Entrer le Code de Remise",
          exclTaxPriceTitle: "Hors Taxe",
          orderTotalExclTaxPriceTitle: "Total de la Commande Hors Taxe",
          orderTotalInclTaxPriceTitle: "Total de la Commande TTC",
          subTotalExclTaxPriceTitle: "Sous-Total Hors Taxe",
          subTotalInclTaxPriceTitle: "Sous-Total TTC",
          shippingExclTaxPriceTitle: "Expédition Hors Taxe",
          shippingInclTaxPriceTitle: "Expédition TTC",
          viewPrintingLocationData: "Voir les emplacements d'impression",
        },
        checkout: {
          checkout: "Paiement",
          emailNotice: "Nous enverrons votre confirmation de commande ici.",
          accountAfterCheckout:
            "Vous pouvez créer un compte après le paiement.",
          emailExists:
            "Cet e-mail est déjà enregistré. Veuillez vous connecter pour continuer.",
          shippingMethod: "Méthode d'Expédition",
          paymentMethod: "Méthode de Paiement",
          shippingAddress: "Adresse d'Expédition",
          shippingAndBillingAddress: "Adresse d'Expédition et de Facturation",
          shippingRequired: "Veuillez sélectionner une méthode d'expédition.",
          paymentMethodRequired:
            "Veuillez sélectionner une méthode de paiement.",
          billingAndShippingAddressSame:
            "Mon adresse de facturation et d'expédition sont les mêmes",
          itemsInCart: "{items} Article(s) dans le Panier",
          orderCommentLabel: "Commentaire de Commande",
          placeOrder: "Passer la Commande",
          orderSuccess: "Commande Réussie",
          orderCancel: "Commande Annulée",
          orderSuccessMessage: "Votre commande a été passée avec succès",
          orderCancelMessage: "Paiement Annulé",
          orderCancelInfo:
            "Malheureusement, votre paiement n'a pas pu être complété et a été annulé.",
          viewOrder: "Voir la Commande",
          orderNumberInfo: "Votre numéro de commande est",
          orderEmailTrackingInfo:
            "Nous vous enverrons un e-mail de confirmation de commande avec les détails et les informations de suivi.",
          makeCheckPayable: "Faire le chèque payable à :",
          sendCheckTo: "Envoyer le Chèque à :",
          orderNotFoundMessage: "Commande non trouvée.",
          poNumberLabel: "Numéro de Bon de Commande",
        },
        quote: {
          quote: "Devis",
          myQuotes: "Mes Devis",
          printQuote: "Imprimer le Devis",
          quoteCart: "Panier de devis",
          emptyQuote: "Vous n'avez aucun article dans votre panier de devis.",
          updateQuote: "Mettre à jour le devis",
          clearQuote: "Vider le devis",
          submitQuote: "Soumettre le devis",
          approveQuote: "Approuver",
          rejectQuote: "Rejeter",
          comment: "Commentaire",
          attachment: "Joindre des Fichiers",
          sendMessage: "Envoyer un Message",
          communicationHistory: "Historique des Communications",
          attachments: "Pièces Jointes",
          noQuotesFound: "Aucun devis trouvé",
        },
        placeholders: {
          email: "Entrez votre E-mail",
          password: "Entrez votre Mot de Passe",
          productSearchPlaceHolder: "Rechercher des produits...",
          country: "Sélectionnez le Pays",
          region: "Sélectionnez l'État/Province",
          regionTextField: "Entrez l'État/Province",
          postalCode: "Entrez le Code Postal",
          emptyDropdown: "Aucun résultat trouvé",
          userProfile: "Profil Utilisateur",
          uploadProfile: "Télécharger le Profil",
          generalPlaceholder: "Entrez {fieldName}",
          selectPlaceholder: "Sélectionnez {fieldName}",
        },
        errors: {
          email: {
            required: "L'e-mail est requis.",
            invalid: "Adresse e-mail invalide.",
          },
          password: {
            required: "Le mot de passe est requis.",
            minLength:
              "Le mot de passe doit comporter au moins {min} caractères.",
            strength:
              "Le mot de passe doit contenir au moins {strength} des éléments suivants : lettres minuscules, lettres majuscules, chiffres et caractères spéciaux.",
            mismatch: "Les mots de passe ne correspondent pas.",
          },
          firstName: {
            required: "Le prénom est requis.",
          },
          lastName: {
            required: "Le nom est requis.",
          },
          name: {
            required: "Le nom est requis.",
          },
          message: {
            required: "Le message est requis.",
          },
          street: {
            required: "L'adresse est requise.",
          },
          city: {
            required: "La ville est requise.",
          },
          region: {
            required: "Veuillez sélectionner une région.",
          },
          postcode: {
            required: "Le code postal est requis.",
          },
          company: {
            required: "La société est requise.",
          },
          country: {
            required: "Veuillez sélectionner un pays.",
          },
          phoneNumber: {
            required: "Le numéro de téléphone est requis",
            invalid: "Numéro de téléphone invalide.",
          },
          summary: {
            required: "Le résumé est requis.",
          },
          reviewDetail: {
            required: "La description de l'avis est requise.",
          },
          rating: {
            required: "Veuillez sélectionner l'une des évaluations ci-dessus.",
          },
          nickname: {
            required: "Le surnom est requis.",
          },
          title: {
            required: "Le titre est requis.",
          },
          detail: {
            required: "Le détail est requis.",
          },
          couponCode: {
            required: "Le code de coupon est requis.",
          },
          general: {
            required: "Ce champ est requis.",
            maxLength: "La longueur maximale est de {max} caractères.",
            allowedFiles: "Types de fichiers autorisés : {types}",
            invalidImageDimensions:
              "Dimensions d'image invalides. Requis : {requiredWidth}x{requiredHeight}, mais obtenu : {receivedWidth}x{receivedHeight}.",
            invalidImage: "Image invalide.",
            fieldRequired: "{field} est requis.",
            minRequired: "Minimum requis : {min}",
            maxAllowed: "Maximum autorisé : {max}",
            minNumber:
              "Veuillez entrer un nombre supérieur à {min} dans ce champ.",
            minExceeded: "Minimum must be {min}",
            maxExceeded: "Maximum must be {max}",
          },
          shippingAddress: {
            required: "Veuillez sélectionner une adresse d'expédition.",
          },
          billingAddress: {
            required: "Veuillez sélectionner une adresse de facturation.",
          },
          billingAndShipping: {
            required:
              "Veuillez sélectionner les adresses d'expédition et de facturation.",
          },
          poNumber: {
            required: "Le numéro de bon de commande est requis.",
          },
        },
        messages: {
          general: {
            unexpectedError:
              "Une erreur inattendue est survenue. Veuillez réessayer plus tard.",
            restrictedActionError:
              "Veuillez vous connecter pour continuer. Si vous êtes déjà connecté, actualisez la page et réessayez.",
          },
          newsletter: {
            success: "Vous vous êtes abonné avec succès à la newsletter.",
            error: "L'abonnement a échoué. Veuillez réessayer plus tard.",
            updateSuccess: "Abonnement à la newsletter mis à jour avec succès.",
            updateError:
              "Échec de la mise à jour de l'abonnement à la newsletter.",
          },
          contactUs: {
            success:
              "Merci de nous avoir contactés avec vos commentaires et questions. Nous vous répondrons très bientôt.",
          },
          search: {
            searchResults: "Résultats de Recherche",
            searchResultsFor: "Résultats de Recherche pour",
            searchNoResults:
              "Restez connecté pour découvrir notre gamme de produits passionnants.",
          },
          register: {
            success: "Inscription réussie",
          },
          login: {
            success: "Connecté avec succès !",
          },
          accountVerify: {
            success:
              "Compte vérifié avec succès, veuillez vous connecter pour continuer !",
            error:
              "Impossible de vérifier le compte. Veuillez réessayer plus tard.",
          },
          forgotPassword: {
            success:
              "Le lien de réinitialisation du mot de passe a été envoyé à votre e-mail.",
          },
          resetPassword: {
            success: "Réinitialisation du mot de passe réussie !",
          },
          accountInformation: {
            success: "Informations sur le compte mises à jour avec succès !",
          },
          cart: {
            updateQuantitySuccess: "Quantité mise à jour avec succès !",
            updateQuantityError: "Échec de la mise à jour de la quantité.",
            clearCustomerCartSuccess: "Panier client vidé avec succès !",
            clearCustomerCartError: "Échec de la vidange du panier client.",
            removeItemSuccess: "Article supprimé du panier avec succès !",
            removeItemError: "Échec de la suppression de l'article du panier.",
            couponSuccess: "Coupon appliqué avec succès !",
            couponError: "Échec de l'application du coupon.",
            removeCouponSuccess: "Coupon supprimé avec succès !",
            removeCouponError: "Échec de la suppression du coupon.",
            moveToWishlistSuccess:
              "L'article a été déplacé avec succès vers votre liste de souhaits.",
            moveToWishlistError:
              "Une erreur est survenue lors du déplacement de l'article vers votre liste de souhaits.",
            addToCartSuccess:
              "L'article a été ajouté avec succès à votre panier.",
            addToCartError:
              "Une erreur s'est produite lors de l'ajout de l'article à votre panier.",
            cartItemNotFound:
              "L'élément du panier n'a pas été trouvé. Veuillez vérifier l'élément et réessayer.",
            noQuotesAvailable:
              "Aucune option d'expédition disponible pour cette adresse.",
            selectOptionToViewPrice:
              "Veuillez sélectionner les autres options requises pour voir le prix en fonction de la quantité saisie.",
            invalidQuantityFormat:
              "Veuillez entrer un nombre valide pour la quantité.",
            maxQuantityExceeded:
              "Vous ne pouvez pas commander plus de {max} unité(s).",
            minQuantityRequired:
              "Un minimum de {min} unité(s) est requis pour continuer.",
            minimumQuantityToAddToCart:
              "Veuillez saisir une quantité pour au moins une option avant d'ajouter au panier.",
            printingRequired:
              "Au moins une méthode et un emplacement d'impression sont requis.",
            stockAvailable: "Seulement {qty} articles disponibles en stock.",
          },
          wishlist: {
            notLoggedIn:
              "Vous devez être connecté pour ajouter des produits à votre liste de souhaits.",
            loginNow: "Connectez-vous maintenant",
            toContinue: "pour continuer.",
            addToWishlistError:
              "Une erreur s'est produite lors de l'ajout du produit à votre liste de souhaits.",
            addToWishlistSuccess:
              "Le produit a été ajouté avec succès à votre liste de souhaits.",
            updateToWishlistError:
              "Une erreur s'est produite lors de la mise à jour du produit dans votre liste de souhaits.",
            updateToWishlistSuccess:
              "Le produit a été mis à jour avec succès dans votre liste de souhaits.",
            removeFromWishlistError:
              "Une erreur s'est produite lors de la suppression du produit de votre liste de souhaits.",
            emptyWishlist:
              "Il semble que votre liste de souhaits soit vide. Commencez à ajouter vos favoris !",
            emailRequired: "L'e-mail est requis.",
            emailInvalid: "E-mail(s) invalide(s) :",
            emailLimitExceeded:
              "Vous avez dépassé le nombre d'adresses e-mail autorisées.",
            textLimitExceeded:
              "Le texte dépasse la limite de caractères autorisée.",
            shareWishlistSuccess:
              "Votre liste de souhaits a été partagée avec succès par e-mail !",
            shareWishlistFailure:
              "Une erreur s'est produite. Impossible d'envoyer l'e-mail. Veuillez réessayer plus tard.",
          },
          checkout: {
            formError:
              "Veuillez remplir tous les champs obligatoires pour continuer.",
          },
          quote: {
            addToQuoteSuccess:
              "L'article a été ajouté avec succès à votre devis.",
            updateQuoteSuccess:
              "L'article a été mis à jour avec succès dans votre devis.",
            addToQuoteError:
              "Une erreur s'est produite lors de l'ajout de l'article à votre devis.",
            addCommentToQuoteError:
              "Une erreur s'est produite lors de l'ajout du commentaire à votre devis.",
            clearCustomerQuoteSuccess: "Devis client vidé avec succès !",
            clearCustomerQuoteError: "Échec de la suppression du devis client.",
            quoteItemNotFound:
              "The quote item isn't found. Verify the item and try again.",
          },
        },
        pagination: {
          prevLabel: "Précédent",
          nextLabel: "Suivant",
          showing: "Affichage",
          of: "de",
          results: "résultats",
          for: "pour",
          resultsPerPage: "Résultats par page",
        },
        orderDetails: {
          order: "Commande",
          reorder: "Commander à Nouveau",
          printOrder: "Imprimer la Commande",
          productName: "Nom du Produit",
          sku: "SKU",
          price: "Prix",
          qty: "Qté",
          subtotal: "Sous-Total",
          ordered: "Commandé",
          shipped: "Expédié",
          refunded: "Remboursé",
          exclTax: "Hors Taxe",
          inclTax: "TTC",
          shippingHandling: "Expédition & Manutention",
          grandTotal: "Total Général",
          tax: "Taxe",
          orderInformation: "Informations sur la Commande",
          shipping: "Expédition",
          address: "Adresse",
          billing: "Facturation",
          methodInformation: "Informations sur la Méthode",
          payment: "Paiement",
          itemsOrdered: "Articles Commandés",
          invoice: "Facture",
          invoices: "Factures",
          shipments: "Expéditions",
          shipment: "Expédition",
          refunds: "Remboursements",
          qtyShipped: "Qté Expédiée",
          printInvoice: "Imprimer la Facture",
          printAllInvoices: "Imprimer Toutes les Factures",
          qtyInvoiced: "Qté Facturée",
          printShipment: "Imprimer l'Expédition",
          printAllShipments: "Imprimer Toutes les Expéditions",
          trackThisShipment: "Suivre Cette Expédition",
          refund: "Remboursement",
          printRefund: "Imprimer le Remboursement",
          printAllRefunds: "Imprimer Tous les Remboursements",
          discountAmount: "Remise",
          rowTotal: "Total de la Ligne",
          aboutYourOrder: "À Propos de Votre Commande",
          allInvoices: "Toutes les Factures",
          allShipments: "Toutes les Expéditions",
          allRefunds: "Tous les Remboursements",
        },
        socialMediaShare: {
          facebook: {
            title: "Partager sur Facebook",
          },
          twitter: {
            title: "Partager sur Twitter",
          },
          linkedin: {
            title: "Partager sur LinkedIn",
          },
          whatsapp: {
            title: "Partager sur WhatsApp",
            message: "Découvrez ce produit :",
          },
          email: {
            title: "Partager par E-mail",
          },
        },
      },
      it_IT: {
        general: {
          categories: "Categorie",
          brandedProducts: "Prodotti di Marca",
          subscribe: "Iscriviti",
          home: "Home",
          noResultsFound: "Nessun risultato trovato.",
          viewAll: "Visualizza Tutto",
          loading: "Caricamento...",
          blogs: "Blog",
          readMore: "Leggi di più",
          viewAllBlogs: "Visualizza Tutti i Blog",
          comingSoon: "In Arrivo !!",
          customerReviews: "Recensioni dei Clienti",
          error: "Si è verificato un errore.",
          pageNotFound: "Pagina Non Trovata",
          pageNotFoundDescription:
            "Ci dispiace, la pagina che stai cercando non esiste o è stata spostata.",
          backToHome: "Torna alla Home",
          clearAll: "Cancella Tutto",
          remove: "Rimuovi",
          save: "Salva",
          greetingMsg: "Ciao",
          frequentlyAskedQuestions: "Domande Frequenti",
          continueShopping: "Continua a Fare Shopping",
          summary: "Riepilogo",
          add: "Aggiungi",
          subtract: "Sottrai",
          chooseFile: "Scegli File",
          cancel: "Annulla",
          change: "Cambia",
          recentPosts: "Post Recenti",
          archive: "Archivio",
          tags: "Tag",
          by: "Di",
          enterToSearchBlogs: "Inserisci per cercare blog...",
          stayTuned: "Resta Sintonizzato!",
          noBlogsAvailable:
            "Non ci sono blog disponibili al momento. Torna presto!",
          noBlogsFound: "Nessun blog trovato",
          contactUs: "Contattaci",
          callAnytime: "Chiama in Qualsiasi Momento",
          sendEmail: "Invia Email",
          getInTouchWithUs: "Mettiti in Contatto con Noi",
          sendMessage: "Invia Messaggio",
          more: "Di più",
          yes: "Sì",
          descriptionTabTitle: "Descrizione",
          additionalInformationTabTitle: "Informazioni aggiuntive",
        },
        products: {
          cart: "Aggiungi al Carrello",
          updateCart: "Aggiorna Carrello",
          productList: "Elenco Prodotti",
          categoryList: "Elenco Categorie",
          quickView: "Visualizzazione Rapida",
          featuredProducts: "Prodotti in Evidenza",
          popularProducts: "Prodotti Popolari",
          newArrivalProducts: "Nuove Arrivi",
          trendingProducts: "Prodotti di Tendenza",
          crossSellProducts: "Prodotti Correlati che Potresti Apprezzare",
          shopNow: "Acquista Ora",
          addToWishlist: "Aggiungi alla Lista dei Desideri",
          updateWishlist: "Aggiorna la lista dei desideri",
          addingToWishlist: "Aggiungendo alla lista dei desideri...",
          updatingToWishlist: "Aggiornamento della lista dei desideri...",
          removeFromWishlist: "Rimuovi dalla Lista dei Desideri",
          inStock: "Disponibile",
          outOfStock: "Esaurito",
          gridView: "Visualizzazione a Griglia",
          listView: "Visualizzazione a Lista",
          filter: "Filtra",
          nowShoppingBy: "Ora Stai Comprando Per",
          trendingCategories: "Categorie di Tendenza",
          isNew: "Nuovo",
          isOnSale: "In Offerta",
          relatedProducts: "Prodotti Correlati",
          recentlyViewProducts: "Prodotti Visti di Recente",
          noReview: "Nessuna recensione disponibile.",
          wishlist: "Lista dei Desideri",
          printingMethods: "Metodi di stampa",
          printLocation: "Posizione di stampa",
          printingMethod: "Metodo di stampa",
          upload: "Caricare",
          productImage: "Immagine Prodotto",
          thumbnailImage: "Immagine Miniatura",
          noImageAvailable: "Nessuna immagine disponibile",
          removeImage: "Rimuovi immagine",
          designItButton: "Personalizza",
          quote: "Aggiungi al Preventivo",
          updateQuote: "Aggiorna preventivo",
          editDesignIt: "Modifica design",
          deleteDesignIt: "Elimina design",
          designDeleteTitle: "Sei assolutamente sicuro?",
          designDeleteDescription:
            "Questa azione non può essere annullata. Questo eliminerà definitivamente il tuo design.",
          designDeleteSuccess: "Il tuo design è stato eliminato con successo.",
          noAdditionalInformationAvailable:
            "Nessuna informazione aggiuntiva disponibile.",
          firstReviewMessage: "Sii il primo a lasciare una recensione",
          buy: "Acquista",
          for: "per",
          eachAnd: "ciascuno e",
          savePercentage: "risparmia {{save}}%",
          noDesignFound: "Nessun design trovato",
          popularSizes: "Dimensioni Popolari",
          customSize: "Dimensione Personalizzata",
          width: "Larghezza",
          height: "Altezza",
          unit: "Unità",
          min: "Min",
          max: "Max",
          recentlyOrderedItems: "Ordini Recenti",
          recentlyWishlistItems: "Lista dei Desideri Recente",
          goToWishlist: "Vai alla Lista dei Desideri",
        },
        registration: {
          createAccount: "Crea Nuovo Account",
          newCustomers: "Nuovi Clienti",
          ifYouHaveAnAccount:
            "Se hai un account, accedi con il tuo indirizzo email.",
          benefits:
            "Creare un account ha molti vantaggi: procedi più velocemente, conserva più di un indirizzo, traccia gli ordini e altro.",
        },
        login: {
          customerLogin: "Accesso Cliente",
          registeredCustomers: "Clienti Registrati",
          ifYouHaveAnAccount:
            "Se hai un account, accedi con il tuo indirizzo email.",
        },
        forgotPassword: {
          forgotYourPassword: "Hai Dimenticato la Tua Password?",
          instruction:
            "Inserisci il tuo indirizzo email qui sotto per ricevere un link per reimpostare la password.",
        },
        customer: {
          label: {
            firstName: "Nome",
            lastName: "Cognome",
            name: "Nome",
            email: "Email",
            password: "Password",
            newPassword: "Nuova Password",
            confirmPassword: "Conferma Password",
            showPassword: "Mostra Password",
            createAccount: "Crea un Account",
            signIn: "Accedi",
            resetMyPassword: "Reimposta la Mia Password",
            setANewPassword: "Imposta una Nuova Password",
            currentPassword: "Password Corrente",
            changeEmail: "Cambia Email",
            changePassword: "Cambia Password",
            phoneNumber: "Telefono",
            companyName: "Azienda",
            addAllToCart: "Aggiungi Tutto al Carrello",
            shareWishlist: "Condividi Lista dei Desideri",
            close: "Chiudi",
            share: "Condividi",
            emails: "Indirizzi email, separati da virgole",
            message: "Messaggio",
          },
          account: {
            myAccount: "Il Mio Account",
            dashboard: "Cruscotto",
            accountInformation: "Informazioni Account",
            address: "Rubrica Indirizzi",
            orders: "I Miei Ordini",
            recentOrders: "Ordini Recenti",
            wishlist: "La Mia Lista dei Desideri",
            myDesigns: "I Miei Design",
            myDesignOrders: "I Miei Ordini di Design",
            subscription: "Iscrizione Newsletter",
            signout: "Disconnetti",
            login: "Accedi",
            signup: "Registrati",
            search: "Cerca",
            date: "Data",
            shipTo: "Spedisci a",
            status: "Stato",
            actions: "Azioni",
            last7Days: "Ultimi 7 Giorni",
            last30Days: "Ultimi 30 Giorni",
            lastMonth: "Ultimo Mese",
            last3Months: "Ultimi 3 Mesi",
            last6Months: "Ultimi 6 Mesi",
            last1Year: "Ultimo Anno",
            view: "Visualizza",
            generalSubscriptionLabel: "Iscrizione Generale",
            subscriptionOption: "Opzione di Iscrizione",
          },
          reviews: {
            title: "Recensioni",
            postedOn: "Pubblicato Il",
            approvedStatus: "Approvato",
            pendingStatus: "In Attesa",
            notApprovedStatus: "Rifiutato",
            youAreReviewingText: "Stai recensendo",
            yourRatingText: "La Tua Valutazione",
            reviewedBy: "Recensito Da",
          },
          addresses: {
            title: "Indirizzi",
            addAddress: "AGGIUNGI INDIRIZZO",
            addNewAddress: "Aggiungi Nuovo Indirizzo",
            editAddress: "Modifica Indirizzo",
            shipping: "Spedizione",
            setAsDefault: "Imposta come Predefinito",
            noDefaultAddress:
              "You have not set a default billing or shipping address.",
            noAddress: "You have not set any address.",
          },
          addNewAddress: {
            title: "AGGIUNGI NUOVO INDIRIZZO",
            addAddress: "AGGIUNGI INDIRIZZO",
            streetAddress1Label: "Indirizzo",
            streetAddress2Label: "Indirizzo: Linea 2",
            cityLabel: "Città",
            companyLabel: "Azienda",
            phoneNumberLabel: "Numero di Telefono",
            defaultBillingLabel:
              "Usa come mio indirizzo di fatturazione predefinito",
            defaultShippingLabel:
              "Usa come mio indirizzo di spedizione predefinito",
          },
        },
        cart: {
          cart: "Carrello",
          shoppingCart: "Carrello della Spesa",
          checkout: "Procedi al Checkout",
          emptyCart: "Non hai articoli nel tuo carrello della spesa.",
          item: "Articolo",
          price: "Prezzo",
          quantity: "Quantità",
          subtotal: "Subtotale",
          shipping: "Spedizione",
          billing: "Fatturazione",
          tax: "Tassa",
          discount: "Sconto",
          orderTotal: "Totale Ordine",
          cartTotal: "Totale Carrello",
          viewCart: "Visualizza Carrello",
          edit: "Modifica",
          delete: "Elimina",
          moveToWishlist: "Sposta nella Lista dei Desideri",
          movingToWishlist: "Spostamento nella lista dei desideri",
          clearShoppingCart: "Svuota il Carrello della Spesa",
          updateShoppingCart: "Aggiorna il Carrello della Spesa",
          cartEstimatedShippingTax: "Stima Spedizione e Tassa",
          cartEstimatedShippingTaxDescription:
            "Inserisci la tua destinazione per ottenere una stima della spedizione.",
          countryLabel: "Paese",
          regionLabel: "Stato/Provincia",
          postalCodeLabel: "Codice Postale",
          applyDiscountCode: "Applica Codice Sconto",
          applyDiscount: "Applica Sconto",
          cancelCoupon: "Annulla Coupon",
          discountCodeLabel: "Inserisci Codice Sconto",
          exclTaxPriceTitle: "Escl. Tassa",
          orderTotalExclTaxPriceTitle: "Totale Ordine Escl. Tassa",
          orderTotalInclTaxPriceTitle: "Totale Ordine Incl. Tassa",
          subTotalExclTaxPriceTitle: "Subtotale Escl. Tassa",
          subTotalInclTaxPriceTitle: "Subtotale Incl. Tassa",
          shippingExclTaxPriceTitle: "Spedizione Escl. Tassa",
          shippingInclTaxPriceTitle: "Spedizione Incl. Tassa",
          viewPrintingLocationData: "Visualizza le posizioni di stampa",
        },
        checkout: {
          checkout: "Checkout",
          emailNotice: "Invieremo qui la conferma del tuo ordine.",
          accountAfterCheckout: "Puoi creare un account dopo il checkout.",
          emailExists: "Questa email è già registrata. Accedi per continuare.",
          shippingMethod: "Metodo di Spedizione",
          paymentMethod: "Metodo di Pagamento",
          shippingAddress: "Indirizzo di Spedizione",
          shippingAndBillingAddress: "Indirizzo di Spedizione e Fatturazione",
          shippingRequired: "Seleziona un metodo di spedizione.",
          paymentMethodRequired: "Seleziona un metodo di pagamento.",
          billingAndShippingAddressSame:
            "Il mio indirizzo di fatturazione e di spedizione sono gli stessi",
          itemsInCart: "{items} Articolo(i) nel Carrello",
          orderCommentLabel: "Commento Ordine",
          placeOrder: "Effettua Ordine",
          orderSuccess: "Ordine Riuscito",
          orderCancel: "Ordine Annullato",
          orderSuccessMessage: "Il tuo ordine è stato effettuato con successo",
          orderCancelMessage: "Pagamento Annullato",
          orderCancelInfo:
            "Sfortunatamente, il tuo pagamento non è stato completato ed è stato annullato.",
          viewOrder: "Visualizza Ordine",
          orderNumberInfo: "Il tuo numero d'ordine è",
          orderEmailTrackingInfo:
            "Ti invieremo un'email di conferma dell'ordine con dettagli e informazioni di tracciamento.",
          makeCheckPayable: "Fai il check intestato a:",
          sendCheckTo: "Invia il Check a:",
          orderNotFoundMessage: "Ordine non trovato.",
          poNumberLabel: "Numero d'Ordine di Acquisto",
        },
        quote: {
          quote: "Preventivo",
          myQuotes: "I Miei Preventivi",
          printQuote: "Stampa Preventivo",
          quoteCart: "Carrello Preventivi",
          emptyQuote: "Non hai articoli nel tuo preventivo.",
          updateQuote: "Aggiorna Preventivo",
          clearQuote: "Cancella Preventivo",
          submitQuote: "Invia Preventivo",
          approveQuote: "Approva",
          rejectQuote: "Rifiuta",
          comment: "Commento",
          attachment: "Allega File",
          sendMessage: "Invia Messaggio",
          communicationHistory: "Cronologia Comunicazioni",
          attachments: "Allegati",
          noQuotesFound: "Nessun preventivo trovato",
        },
        placeholders: {
          email: "Inserisci la tua Email",
          password: "Inserisci la tua Password",
          productSearchPlaceHolder: "Cerca prodotti...",
          country: "Seleziona Paese",
          region: "Seleziona Stato/Provincia",
          regionTextField: "Inserisci Stato/Provincia",
          postalCode: "Inserisci Codice Postale",
          emptyDropdown: "Nessun risultato trovato",
          userProfile: "Profilo Utente",
          uploadProfile: "Carica Profilo",
          generalPlaceholder: "Inserisci {fieldName}",
          selectPlaceholder: "Seleziona {fieldName}",
        },
        errors: {
          email: {
            required: "L'email è obbligatoria.",
            invalid: "Indirizzo email non valido.",
          },
          password: {
            required: "La password è obbligatoria.",
            minLength: "La password deve contenere almeno {min} caratteri.",
            strength:
              "La password deve contenere almeno {strength} dei seguenti: lettere minuscole, lettere maiuscole, numeri e caratteri speciali.",
            mismatch: "Le password non corrispondono.",
          },
          firstName: {
            required: "Il nome è obbligatorio.",
          },
          lastName: {
            required: "Il cognome è obbligatorio.",
          },
          name: {
            required: "Il nome è obbligatorio.",
          },
          message: {
            required: "Il messaggio è obbligatorio.",
          },
          street: {
            required: "L'indirizzo è obbligatorio.",
          },
          city: {
            required: "La città è obbligatoria.",
          },
          region: {
            required: "Seleziona la regione.",
          },
          postcode: {
            required: "Il codice postale è obbligatorio.",
          },
          company: {
            required: "L'azienda è obbligatoria.",
          },
          country: {
            required: "Seleziona il paese.",
          },
          phoneNumber: {
            required: "Il numero di telefono è obbligatorio",
            invalid: "Numero di telefono non valido.",
          },
          summary: {
            required: "Il riepilogo è obbligatorio.",
          },
          reviewDetail: {
            required: "La descrizione della recensione è obbligatoria.",
          },
          rating: {
            required: "Seleziona uno di ciascuno dei punteggi sopra.",
          },
          nickname: {
            required: "Il soprannome è obbligatorio.",
          },
          title: {
            required: "Il titolo è obbligatorio.",
          },
          detail: {
            required: "Il dettaglio è obbligatorio.",
          },
          couponCode: {
            required: "Il codice coupon è obbligatorio.",
          },
          general: {
            required: "Questo campo è obbligatorio.",
            maxLength: "La lunghezza massima è {max} caratteri.",
            allowedFiles: "Tipi di file consentiti: {types}",
            invalidImageDimensions:
              "Dimensioni immagine non valide. Richiesto: {requiredWidth}x{requiredHeight}, ma ricevuto: {receivedWidth}x{receivedHeight}.",
            invalidImage: "Immagine non valida.",
            fieldRequired: "{field} è obbligatorio.",
            minRequired: "Minimo richiesto: {min}",
            maxAllowed: "Massimo consentito: {max}",
            minNumber: "Inserisci un numero maggiore di {min} in questo campo.",
            minExceeded: "Minimum must be {min}",
            maxExceeded: "Maximum must be {max}",
          },
          shippingAddress: {
            required: "Seleziona un indirizzo di spedizione.",
          },
          billingAddress: {
            required: "Seleziona un indirizzo di fatturazione.",
          },
          billingAndShipping: {
            required: "Seleziona indirizzi di spedizione e fatturazione.",
          },
          poNumber: {
            required: "Il numero d'ordine di acquisto è obbligatorio.",
          },
        },
        messages: {
          general: {
            unexpectedError:
              "Si è verificato un errore imprevisto. Riprova più tardi.",
            restrictedActionError:
              "Accedi per continuare. Se hai già effettuato l'accesso, aggiorna la pagina e riprova.",
          },
          newsletter: {
            success: "Ti sei iscritto con successo alla newsletter.",
            error: "L'iscrizione è fallita. Riprova più tardi.",
            updateSuccess:
              "Iscrizione alla newsletter aggiornata con successo.",
            updateError: "Impossibile aggiornare l'iscrizione alla newsletter.",
          },
          contactUs: {
            success:
              "Grazie per averci contattato con i tuoi commenti e domande. Ti risponderemo molto presto.",
          },
          search: {
            searchResults: "Risultati di Ricerca",
            searchResultsFor: "Risultati di Ricerca per",
            searchNoResults:
              "Rimani connesso per scoprire la nostra entusiasmante gamma di prodotti.",
          },
          register: {
            success: "Registrazione avvenuta con successo",
          },
          login: {
            success: "Accesso avvenuto con successo!",
          },
          accountVerify: {
            success:
              "Account verificato con successo, Esegui l'accesso per continuare!",
            error: "Impossibile verificare l'account. Riprova più tardi.",
          },
          forgotPassword: {
            success:
              "Il link per reimpostare la password è stato inviato alla tua email.",
          },
          resetPassword: {
            success: "Reimpostazione della password avvenuta con successo!",
          },
          accountInformation: {
            success: "Informazioni sull'account aggiornate con successo!",
          },
          cart: {
            updateQuantitySuccess: "Quantità aggiornata con successo!",
            updateQuantityError: "Impossibile aggiornare la quantità.",
            clearCustomerCartSuccess:
              "Carrello del cliente svuotato con successo!",
            clearCustomerCartError:
              "Impossibile svuotare il carrello del cliente.",
            removeItemSuccess: "Articolo rimosso dal carrello con successo!",
            removeItemError: "Impossibile rimuovere l'articolo dal carrello.",
            couponSuccess: "Coupon applicato con successo!",
            couponError: "Impossibile applicare il coupon.",
            removeCouponSuccess: "Coupon rimosso con successo!",
            removeCouponError: "Impossibile rimuovere il coupon.",
            moveToWishlistSuccess:
              "L'articolo è stato spostato con successo nella tua lista dei desideri.",
            moveToWishlistError:
              "Si è verificato un errore durante lo spostamento dell'articolo nella tua lista dei desideri.",
            addToCartSuccess:
              "L'articolo è stato aggiunto con successo al tuo carrello.",
            addToCartError:
              "Si è verificato un errore durante l'aggiunta dell'articolo al tuo carrello.",
            cartItemNotFound:
              "L'articolo del carrello non è stato trovato. Verificare l'articolo e riprovare.",
            noQuotesAvailable:
              "Nessuna opzione di spedizione disponibile per questo indirizzo.",
            selectOptionToViewPrice:
              "Seleziona le altre opzioni richieste per visualizzare il prezzo in base alla quantità inserita.",
            invalidQuantityFormat:
              "Inserisci un numero valido per la quantità.",
            maxQuantityExceeded: "Non puoi ordinare più di {max} unità.",
            minQuantityRequired:
              "È necessario un minimo di {min} unità per procedere.",
            minimumQuantityToAddToCart:
              "Inserisci una quantità per almeno un'opzione prima di aggiungere al carrello.",
            printingRequired:
              "È richiesto almeno un metodo e una posizione di stampa.",
            stockAvailable: "Solo {qty} articoli disponibili in magazzino.",
          },
          wishlist: {
            notLoggedIn:
              "Devi accedere per aggiungere prodotti alla tua lista dei desideri.",
            loginNow: "Accedi ora",
            toContinue: "per continuare.",
            addToWishlistError:
              "Qualcosa è andato storto durante l'aggiunta del prodotto alla tua lista dei desideri.",
            addToWishlistSuccess:
              "Il prodotto è stato aggiunto con successo alla tua lista dei desideri.",
            updateToWishlistError:
              "Qualcosa è andato storto durante l'aggiornamento del prodotto nella tua lista dei desideri.",
            updateToWishlistSuccess:
              "Il prodotto è stato aggiornato con successo nella tua lista dei desideri.",
            removeFromWishlistError:
              "Qualcosa è andato storto durante la rimozione del prodotto dalla tua lista dei desideri.",
            emptyWishlist:
              "Sembra che la tua lista dei desideri sia vuota. Inizia ad aggiungere i tuoi preferiti!",
            emailRequired: "L'email è obbligatoria.",
            emailInvalid: "Email non valide:",
            emailLimitExceeded:
              "Hai superato il numero consentito di indirizzi email.",
            textLimitExceeded:
              "Il testo supera il limite di caratteri consentito.",
            shareWishlistSuccess:
              "La tua lista dei desideri è stata condivisa con successo via email!",
            shareWishlistFailure:
              "Qualcosa è andato storto. Impossibile inviare l'email. Riprova più tardi.",
          },
          checkout: {
            formError: "Compila tutti i campi obbligatori per procedere.",
          },
          quote: {
            addToQuoteSuccess:
              "L'articolo è stato aggiunto con successo al tuo preventivo.",
            updateQuoteSuccess:
              "L'articolo è stato aggiornato correttamente nel tuo preventivo.",
            addToQuoteError:
              "Si è verificato un errore durante l'aggiunta dell'articolo al tuo preventivo.",
            addCommentToQuoteError:
              "Si è verificato un errore durante l'aggiunta del commento al tuo preventivo.",
            clearCustomerQuoteSuccess:
              "Preventivo cliente cancellato con successo!",
            clearCustomerQuoteError:
              "Impossibile cancellare il preventivo cliente.",
            quoteItemNotFound:
              "The quote item isn't found. Verify the item and try again.",
          },
        },
        pagination: {
          prevLabel: "Precedente",
          nextLabel: "Successivo",
          showing: "Mostrando",
          of: "di",
          results: "risultati",
          for: "per",
          resultsPerPage: "Risultati per pagina",
        },
        orderDetails: {
          order: "Ordine",
          reorder: "Riordina",
          printOrder: "Stampa Ordine",
          productName: "Nome Prodotto",
          sku: "SKU",
          price: "Prezzo",
          qty: "Qtà",
          subtotal: "Subtotale",
          ordered: "Ordinato",
          shipped: "Spedito",
          refunded: "Rimborsato",
          exclTax: "Escl. Tassa",
          inclTax: "Incl. Tassa",
          shippingHandling: "Spedizione e Gestione",
          grandTotal: "Totale Generale",
          tax: "Tassa",
          orderInformation: "Informazioni Ordine",
          shipping: "Spedizione",
          address: "Indirizzo",
          billing: "Fatturazione",
          methodInformation: "Informazioni Metodo",
          payment: "Pagamento",
          itemsOrdered: "Articoli Ordinati",
          invoice: "Fattura",
          invoices: "Fatture",
          shipments: "Spedizioni",
          shipment: "Spedizione",
          refunds: "Rimborsi",
          qtyShipped: "Qtà Spedita",
          printInvoice: "Stampa Fattura",
          printAllInvoices: "Stampa Tutte le Fatture",
          qtyInvoiced: "Qtà Fatturata",
          printShipment: "Stampa Spedizione",
          printAllShipments: "Stampa Tutte le Spedizioni",
          trackThisShipment: "Traccia Questa Spedizione",
          refund: "Rimborso",
          printRefund: "Stampa Rimborso",
          printAllRefunds: "Stampa Tutti i Rimborsi",
          discountAmount: "Sconto",
          rowTotal: "Totale Riga",
          aboutYourOrder: "Informazioni sul Tuo Ordine",
          allInvoices: "Tutte le Fatture",
          allShipments: "Tutte le Spedizioni",
          allRefunds: "Tutti i Rimborsi",
        },
        socialMediaShare: {
          facebook: {
            title: "Condividi su Facebook",
          },
          twitter: {
            title: "Condividi su Twitter",
          },
          linkedin: {
            title: "Condividi su LinkedIn",
          },
          whatsapp: {
            title: "Condividi su WhatsApp",
            message: "Dai un'occhiata a questo prodotto:",
          },
          email: {
            title: "Condividi via Email",
          },
        },
      },
    },
  };
  try {
    const clientApi = await client();
    const response = await fetchWithCache(
      async () => {
        return clientApi.request("getLanguageTranslation").execute();
      },
      {
        cacheTitle: "translation",
        tagsTitle: "translation",
      }
    );

    return response;
  } catch (error) {
    console.error("Error fetching translation:", error);
    return {
      status: "error",
      data: null,
    };
  }
}
