const reservations = [];

const TAX_RATE = 0.12;

const STORAGE_KEY =
    "smartHotelReservations";

const ROOM_RATES = {
    Standard: 1500,
    Deluxe: 2500,
    Family: 3500,
    Suite: 5000
};

const ROOM_CAPACITIES = {
    Standard: 2,
    Deluxe: 3,
    Family: 5,
    Suite: 6
};

const DISCOUNT_RATES = {
    None: 0,
    "Senior Citizen": 0.20,
    "Person with Disability": 0.20,
    "Corporate Client": 0.10,
    "Promotional Discount": 0.05
};

let editingReservationId = null;
let selectedReservationId = null;
let paymentReservationId = null;

const reservationForm =
    document.getElementById("reservationForm");

const reservationIdInput =
    document.getElementById("reservationId");

const guestNameInput =
    document.getElementById("guestName");

const contactNumberInput =
    document.getElementById("contactNumber");

const emailInput =
    document.getElementById("email");

const roomTypeInput =
    document.getElementById("roomType");

const roomInformation =
    document.getElementById("roomInformation");

const checkInDateInput =
    document.getElementById("checkInDate");

const checkOutDateInput =
    document.getElementById("checkOutDate");

const numberOfGuestsInput =
    document.getElementById("numberOfGuests");

const discountTypeInput =
    document.getElementById("discountType");

const amountPaidInput =
    document.getElementById("amountPaid");

const reservationStatusInput =
    document.getElementById("reservationStatus");

const saveButton =
    document.getElementById("saveButton");

const clearFormButton =
    document.getElementById("clearFormButton");

const message =
    document.getElementById("message");

const reservationTableBody =
    document.getElementById("reservationTableBody");

const emptyMessage =
    document.getElementById("emptyMessage");

const objectOutput =
    document.getElementById("objectOutput");

const paymentPanel =
    document.getElementById("paymentPanel");

const paymentReservationInfo =
    document.getElementById(
        "paymentReservationInfo"
    );

const paymentCurrentPaid =
    document.getElementById(
        "paymentCurrentPaid"
    );

const paymentCurrentBalance =
    document.getElementById(
        "paymentCurrentBalance"
    );

const additionalPaymentInput =
    document.getElementById(
        "additionalPayment"
    );

const processPaymentButton =
    document.getElementById(
        "processPaymentButton"
    );

const cancelPaymentButton =
    document.getElementById(
        "cancelPaymentButton"
    );

const searchInput =
    document.getElementById("searchInput");

const roomFilter =
    document.getElementById("roomFilter");

const paymentFilter =
    document.getElementById("paymentFilter");

const statusFilter =
    document.getElementById("statusFilter");

const sortOption =
    document.getElementById("sortOption");

const resetFiltersButton =
    document.getElementById(
        "resetFiltersButton"
    );

const displayedRecordCount =
    document.getElementById(
        "displayedRecordCount"
    );

const exportJsonButton =
    document.getElementById(
        "exportJsonButton"
    );

const copyJsonButton =
    document.getElementById(
        "copyJsonButton"
    );

const clearAllButton =
    document.getElementById(
        "clearAllButton"
    );

// Create plain reservation data.
function createPlainReservation(
    reservation
) {
    return {
        id: reservation.id,
        guestName:
            reservation.guestName,
        contactNumber:
            reservation.contactNumber,
        email:
            reservation.email,
        roomType:
            reservation.roomType,
        ratePerNight:
            reservation.ratePerNight,
        checkInDate:
            reservation.checkInDate,
        checkOutDate:
            reservation.checkOutDate,
        numberOfNights:
            reservation.numberOfNights,
        numberOfGuests:
            reservation.numberOfGuests,
        services:
            reservation.services,
        discountType:
            reservation.discountType,
        discountRate:
            reservation.discountRate,
        roomCharge:
            reservation.roomCharge,
        serviceCharges:
            reservation.serviceCharges,
        discountAmount:
            reservation.discountAmount,
        subtotal:
            reservation.subtotal,
        taxAmount:
            reservation.taxAmount,
        totalBill:
            reservation.totalBill,
        amountPaid:
            reservation.amountPaid,
        balance:
            reservation.balance,
        paymentStatus:
            reservation.paymentStatus,
        reservationStatus:
            reservation.reservationStatus
    };
}

// Save reservations.
function saveReservations() {
    const reservationData =
        reservations.map(
            reservation =>
                createPlainReservation(
                    reservation
                )
        );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(
            reservationData
        )
    );
}

// Load reservations.
function loadReservations() {
    const savedData =
        localStorage.getItem(
            STORAGE_KEY
        );

    if (!savedData) {
        return;
    }

    try {
        const reservationData =
            JSON.parse(savedData);

        if (!Array.isArray(
            reservationData
        )) {
            throw new Error(
                "Invalid reservation data."
            );
        }

        while (
            reservations.length > 0
        ) {
            reservations.pop();
        }

        for (
            const data of reservationData
        ) {
            const reservation =
                createReservation(
                    data.id,
                    data.guestName,
                    data.contactNumber,
                    data.email,
                    data.roomType,
                    data.ratePerNight,
                    data.checkInDate,
                    data.checkOutDate,
                    data.numberOfNights,
                    data.numberOfGuests,
                    data.services || [],
                    data.discountType,
                    data.discountRate,
                    data.roomCharge,
                    data.serviceCharges,
                    data.discountAmount,
                    data.subtotal,
                    data.taxAmount,
                    data.totalBill,
                    data.amountPaid,
                    data.balance,
                    data.paymentStatus,
                    data.reservationStatus
                );

            reservations.push(
                reservation
            );
        }
    } catch (error) {
        localStorage.removeItem(
            STORAGE_KEY
        );

        showMessage(
            "Saved reservation data could not be loaded.",
            "error"
        );

        console.error(error);
    }
}

// Export reservations as JSON.
function exportAsJson() {
    if (reservations.length === 0) {
        showMessage(
            "There are no reservations to export.",
            "error"
        );

        return;
    }

    const exportData =
        reservations.map(
            reservation =>
                createPlainReservation(
                    reservation
                )
        );

    const json =
        JSON.stringify(
            exportData,
            null,
            2
        );

    objectOutput.textContent =
`RESERVATION RECORDS IN JSON FORMAT

${json}`;

    showMessage(
        "Reservation records exported as JSON.",
        "success"
    );

    objectOutput.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Copy JSON output.
async function copyJsonOutput() {
    const output =
        objectOutput.textContent;

    if (
        !output.includes(
            "RESERVATION RECORDS IN JSON FORMAT"
        )
    ) {
        showMessage(
            "Export the reservation records first.",
            "error"
        );

        return;
    }

    try {
        await navigator.clipboard.writeText(
            output
        );

        showMessage(
            "JSON output copied successfully.",
            "success"
        );
    } catch (error) {
        const temporaryInput =
            document.createElement(
                "textarea"
            );

        temporaryInput.value =
            output;

        document.body.appendChild(
            temporaryInput
        );

        temporaryInput.select();

        document.execCommand(
            "copy"
        );

        temporaryInput.remove();

        showMessage(
            "JSON output copied successfully.",
            "success"
        );
    }
}

// Clear all reservations.
function clearAllReservations() {
    if (reservations.length === 0) {
        showMessage(
            "There are no reservations to clear.",
            "error"
        );

        return;
    }

    const confirmed =
        confirm(
            "Are you sure you want to delete " +
            "all reservation records?"
        );

    if (!confirmed) {
        return;
    }

    while (
        reservations.length > 0
    ) {
        reservations.pop();
    }

    localStorage.removeItem(
        STORAGE_KEY
    );

    editingReservationId = null;
    selectedReservationId = null;
    paymentReservationId = null;

    searchInput.value = "";
    roomFilter.value = "";
    paymentFilter.value = "";
    statusFilter.value = "";
    sortOption.value = "";

    resetForm();
    closePaymentPanel();
    resetBillingPreview();

    objectOutput.textContent =
        "No reservation is currently selected.";

    refreshAllDisplays();

    showMessage(
        "All reservation records were cleared.",
        "success"
    );
}

// Get selected services.
function getSelectedServices() {
    const selectedServices =
        document.querySelectorAll(
            'input[name="services"]:checked'
        );

    return Array.from(
        selectedServices,
        service => service.value
    );
}

// Get room rate.
function getRoomRate(roomType) {
    return ROOM_RATES[roomType] || 0;
}

// Get room capacity.
function getRoomCapacity(roomType) {
    return ROOM_CAPACITIES[roomType] || 0;
}

// Calculate number of nights.
function calculateNumberOfNights(
    checkInDate,
    checkOutDate
) {
    const checkIn =
        new Date(checkInDate);

    const checkOut =
        new Date(checkOutDate);

    const difference =
        checkOut - checkIn;

    const millisecondsPerDay =
        1000 * 60 * 60 * 24;

    return difference / millisecondsPerDay;
}

// Calculate room charge.
function calculateRoomCharge(
    ratePerNight,
    numberOfNights
) {
    return ratePerNight * numberOfNights;
}

// Calculate service charges.
function calculateServiceCharges(
    services,
    numberOfGuests,
    numberOfNights
) {
    let totalServiceCharges = 0;

    for (const service of services) {
        if (service === "Breakfast Package") {
            totalServiceCharges +=
                350 *
                numberOfGuests *
                numberOfNights;
        } else if (service === "Airport Transfer") {
            totalServiceCharges += 1500;
        } else if (service === "Extra Bed") {
            totalServiceCharges +=
                800 * numberOfNights;
        } else if (service === "Laundry Service") {
            totalServiceCharges += 500;
        } else if (service === "Tour Package") {
            totalServiceCharges += 2500;
        }
    }

    return totalServiceCharges;
}

// Get discount rate.
function getDiscountRate(discountType) {
    return DISCOUNT_RATES[discountType] || 0;
}

// Calculate discount.
function calculateDiscount(
    roomCharge,
    discountRate
) {
    return roomCharge * discountRate;
}

// Calculate subtotal.
function calculateSubtotal(
    roomCharge,
    discountAmount,
    serviceCharges
) {
    const discountedRoomCharge =
        roomCharge - discountAmount;

    return (
        discountedRoomCharge +
        serviceCharges
    );
}

// Calculate tax.
function calculateTax(subtotal) {
    return subtotal * TAX_RATE;
}

// Calculate total bill.
function calculateTotalBill(
    subtotal,
    taxAmount
) {
    return subtotal + taxAmount;
}

// Calculate balance.
function calculateBalance(
    totalBill,
    amountPaid
) {
    return totalBill - amountPaid;
}

// Determine payment status.
function determinePaymentStatus(
    amountPaid,
    totalBill
) {
    const paidAmount =
        Number(amountPaid.toFixed(2));

    const billAmount =
        Number(totalBill.toFixed(2));

    if (paidAmount === 0) {
        return "Unpaid";
    }

    if (paidAmount < billAmount) {
        return "Partially Paid";
    }

    return "Fully Paid";
}

// Validate form input.
function validateInput(
    id,
    guestName,
    contactNumber,
    email,
    roomType,
    checkInDate,
    checkOutDate,
    numberOfGuests,
    amountPaid,
    reservationStatus,
    totalBill
) {
    if (id === "") {
        return "Please enter the reservation ID.";
    }

    const editingId =
        editingReservationId === null
            ? ""
            : editingReservationId.toLowerCase();

    const existingReservation =
        reservations.find(
            reservation =>
                reservation.id.toLowerCase() ===
                    id.toLowerCase() &&
                reservation.id.toLowerCase() !==
                    editingId
        );

    if (existingReservation) {
        return "The reservation ID already exists.";
    }

    if (guestName === "") {
        return "Please enter the guest name.";
    }

    if (contactNumber === "") {
        return "Please enter the contact number.";
    }

    if (email === "") {
        return "Please enter the email address.";
    }

    if (roomType === "") {
        return "Please select a room type.";
    }

    if (checkInDate === "") {
        return "Please select the check-in date.";
    }

    if (checkOutDate === "") {
        return "Please select the check-out date.";
    }

    if (
        new Date(checkOutDate) <=
        new Date(checkInDate)
    ) {
        return (
            "Check-out date must be later " +
            "than the check-in date."
        );
    }

    if (
        numberOfGuestsInput.value === "" ||
        Number.isNaN(numberOfGuests) ||
        numberOfGuests < 1 ||
        !Number.isInteger(numberOfGuests)
    ) {
        return "Please enter a valid number of guests.";
    }

    const roomCapacity =
        getRoomCapacity(roomType);

    if (numberOfGuests > roomCapacity) {
        return (
            `A ${roomType} Room can accommodate ` +
            `a maximum of ${roomCapacity} guests.`
        );
    }

    if (
        amountPaidInput.value === "" ||
        Number.isNaN(amountPaid) ||
        amountPaid < 0
    ) {
        return "Please enter a valid payment amount.";
    }

    if (amountPaid > totalBill) {
        return (
            "Amount paid must not exceed " +
            "the total bill."
        );
    }

    if (reservationStatus === "") {
        return "Please select the reservation status.";
    }

    return "";
}

// Format Philippine currency.
function formatCurrency(amount) {
    return amount.toLocaleString("en-PH", {
        style: "currency",
        currency: "PHP"
    });
}

// Show message.
function showMessage(text, type) {
    message.textContent = text;
    message.className =
        `message ${type}`;
}

// Display billing preview.
function displayBillingPreview(billing) {
    document.getElementById(
        "billingServices"
    ).textContent =
        billing.services.length > 0
            ? billing.services.join(", ")
            : "None";

    document.getElementById(
        "billingRoomRate"
    ).textContent =
        formatCurrency(billing.ratePerNight);

    document.getElementById(
        "billingNights"
    ).textContent =
        billing.numberOfNights;

    document.getElementById(
        "billingRoomCharge"
    ).textContent =
        formatCurrency(billing.roomCharge);

    document.getElementById(
        "billingServiceCharges"
    ).textContent =
        formatCurrency(billing.serviceCharges);

    document.getElementById(
        "billingDiscountRate"
    ).textContent =
        `${(billing.discountRate * 100).toFixed(0)}%`;

    document.getElementById(
        "billingDiscountAmount"
    ).textContent =
        formatCurrency(billing.discountAmount);

    document.getElementById(
        "billingDiscountedRoomCharge"
    ).textContent =
        formatCurrency(
            billing.discountedRoomCharge
        );

    document.getElementById(
        "billingSubtotal"
    ).textContent =
        formatCurrency(billing.subtotal);

    document.getElementById(
        "billingTaxAmount"
    ).textContent =
        formatCurrency(billing.taxAmount);

    document.getElementById(
        "billingTotalBill"
    ).textContent =
        formatCurrency(billing.totalBill);

    document.getElementById(
        "billingAmountPaid"
    ).textContent =
        formatCurrency(billing.amountPaid);

    document.getElementById(
        "billingBalance"
    ).textContent =
        formatCurrency(billing.balance);

    document.getElementById(
        "billingPaymentStatus"
    ).textContent =
        billing.paymentStatus;
}

// Reset billing preview.
function resetBillingPreview() {
    document.getElementById(
        "billingServices"
    ).textContent = "None";

    document.getElementById(
        "billingRoomRate"
    ).textContent = "₱0.00";

    document.getElementById(
        "billingNights"
    ).textContent = "0";

    document.getElementById(
        "billingRoomCharge"
    ).textContent = "₱0.00";

    document.getElementById(
        "billingServiceCharges"
    ).textContent = "₱0.00";

    document.getElementById(
        "billingDiscountRate"
    ).textContent = "0%";

    document.getElementById(
        "billingDiscountAmount"
    ).textContent = "₱0.00";

    document.getElementById(
        "billingDiscountedRoomCharge"
    ).textContent = "₱0.00";

    document.getElementById(
        "billingSubtotal"
    ).textContent = "₱0.00";

    document.getElementById(
        "billingTaxAmount"
    ).textContent = "₱0.00";

    document.getElementById(
        "billingTotalBill"
    ).textContent = "₱0.00";

    document.getElementById(
        "billingAmountPaid"
    ).textContent = "₱0.00";

    document.getElementById(
        "billingBalance"
    ).textContent = "₱0.00";

    document.getElementById(
        "billingPaymentStatus"
    ).textContent = "Unpaid";
}

// Create reservation object.
function createReservation(
    id,
    guestName,
    contactNumber,
    email,
    roomType,
    ratePerNight,
    checkInDate,
    checkOutDate,
    numberOfNights,
    numberOfGuests,
    services,
    discountType,
    discountRate,
    roomCharge,
    serviceCharges,
    discountAmount,
    subtotal,
    taxAmount,
    totalBill,
    amountPaid,
    balance,
    paymentStatus,
    reservationStatus
) {
    return {
        id,
        guestName,
        contactNumber,
        email,
        roomType,
        ratePerNight,
        checkInDate,
        checkOutDate,
        numberOfNights,
        numberOfGuests,
        services,
        discountType,
        discountRate,
        roomCharge,
        serviceCharges,
        discountAmount,
        subtotal,
        taxAmount,
        totalBill,
        amountPaid,
        balance,
        paymentStatus,
        reservationStatus,

        getReservationSummary() {
            return (
                `${this.id} - ${this.guestName}, ` +
                `${this.roomType} Room, ` +
                `${this.numberOfNights} night(s)`
            );
        },

        getGuestSummary() {
            return (
                `${this.guestName} - ` +
                `${this.numberOfGuests} guest(s) - ` +
                `${this.roomType} Room`
            );
        },

        getPaymentRemark() {
            if (this.paymentStatus === "Fully Paid") {
                return "Payment Complete";
            }

            if (this.paymentStatus === "Partially Paid") {
                return "Partial Payment";
            }

            return "Payment Required";
        }
    };
}

// Get payment class.
function getPaymentClass(paymentStatus) {
    if (paymentStatus === "Fully Paid") {
        return "payment-fully-paid";
    }

    if (paymentStatus === "Partially Paid") {
        return "payment-partially-paid";
    }

    return "payment-unpaid";
}

// Get reservation class.
function getReservationClass(reservationStatus) {
    if (reservationStatus === "Checked In") {
        return "status-checked-in";
    }

    if (reservationStatus === "Checked Out") {
        return "status-checked-out";
    }

    if (reservationStatus === "Cancelled") {
        return "status-cancelled";
    }

    return "status-reserved";
}

// Create reservation row.
function createReservationRow(
    reservation,
    index
) {
    const {
        id,
        guestName,
        roomType,
        checkInDate,
        checkOutDate,
        numberOfNights,
        numberOfGuests,
        services,
        totalBill,
        amountPaid,
        balance,
        paymentStatus,
        reservationStatus
    } = reservation;

    const row =
        document.createElement("tr");

    if (id === selectedReservationId) {
        row.className = "selected-row";
    }

    const serviceText =
        services.length > 0
            ? services.join(", ")
            : "None";

    row.innerHTML = `
        <td>${index + 1}</td>
        <td>${id}</td>
        <td>${guestName}</td>
        <td>${roomType}</td>
        <td>${checkInDate}</td>
        <td>${checkOutDate}</td>
        <td>${numberOfNights}</td>
        <td>${numberOfGuests}</td>
        <td>${serviceText}</td>

        <td class="money">
            ${formatCurrency(totalBill)}
        </td>

        <td class="money">
            ${formatCurrency(amountPaid)}
        </td>

        <td class="money">
            ${formatCurrency(balance)}
        </td>

        <td class="${getPaymentClass(paymentStatus)}">
            ${paymentStatus}
        </td>

        <td class="${getReservationClass(reservationStatus)}">
            ${reservationStatus}
        </td>

        <td>
            <button
                type="button"
                class="view-button"
                data-action="view"
                data-id="${id}"
            >
                View
            </button>

            <button
                type="button"
                class="edit-button"
                data-action="edit"
                data-id="${id}"
            >
                Edit
            </button>

            <button
                type="button"
                class="payment-button"
                data-action="payment"
                data-id="${id}"
            >
                Payment
            </button>

            <button
                type="button"
                class="delete-button"
                data-action="delete"
                data-id="${id}"
            >
                Delete
            </button>
        </td>
    `;

    return row;
}

// Search reservations.
function searchReservations(
    reservationList,
    searchTerm
) {
    const normalizedSearch =
        searchTerm.trim().toLowerCase();

    if (normalizedSearch === "") {
        return [...reservationList];
    }

    return reservationList.filter(
        reservation => {
            const id =
                reservation.id.toLowerCase();

            const guestName =
                reservation.guestName.toLowerCase();

            const contactNumber =
                reservation.contactNumber.toLowerCase();

            const email =
                reservation.email.toLowerCase();

            return (
                id.includes(normalizedSearch) ||
                guestName.includes(normalizedSearch) ||
                contactNumber.includes(normalizedSearch) ||
                email.includes(normalizedSearch)
            );
        }
    );
}

// Filter reservations.
function filterReservations(
    reservationList,
    selectedRoom,
    selectedPayment,
    selectedStatus
) {
    return reservationList.filter(
        reservation => {
            const matchesRoom =
                selectedRoom === "" ||
                reservation.roomType ===
                    selectedRoom;

            const matchesPayment =
                selectedPayment === "" ||
                reservation.paymentStatus ===
                    selectedPayment;

            const matchesStatus =
                selectedStatus === "" ||
                reservation.reservationStatus ===
                    selectedStatus;

            return (
                matchesRoom &&
                matchesPayment &&
                matchesStatus
            );
        }
    );
}

// Sort reservations.
function sortReservations(
    reservationList,
    selectedSort
) {
    const sortedReservations = [
        ...reservationList
    ];

    if (selectedSort === "guest-az") {
        sortedReservations.sort(
            (first, second) =>
                first.guestName.localeCompare(
                    second.guestName
                )
        );
    } else if (
        selectedSort === "guest-za"
    ) {
        sortedReservations.sort(
            (first, second) =>
                second.guestName.localeCompare(
                    first.guestName
                )
        );
    } else if (
        selectedSort === "checkin-earliest"
    ) {
        sortedReservations.sort(
            (first, second) =>
                new Date(first.checkInDate) -
                new Date(second.checkInDate)
        );
    } else if (
        selectedSort === "checkin-latest"
    ) {
        sortedReservations.sort(
            (first, second) =>
                new Date(second.checkInDate) -
                new Date(first.checkInDate)
        );
    } else if (
        selectedSort === "bill-lowest"
    ) {
        sortedReservations.sort(
            (first, second) =>
                first.totalBill -
                second.totalBill
        );
    } else if (
        selectedSort === "bill-highest"
    ) {
        sortedReservations.sort(
            (first, second) =>
                second.totalBill -
                first.totalBill
        );
    } else if (
        selectedSort === "balance-lowest"
    ) {
        sortedReservations.sort(
            (first, second) =>
                first.balance -
                second.balance
        );
    } else if (
        selectedSort === "balance-highest"
    ) {
        sortedReservations.sort(
            (first, second) =>
                second.balance -
                first.balance
        );
    }

    return sortedReservations;
}

// Get displayed reservations.
function getDisplayedReservations() {
    let displayedReservations =
        searchReservations(
            reservations,
            searchInput.value
        );

    displayedReservations =
        filterReservations(
            displayedReservations,
            roomFilter.value,
            paymentFilter.value,
            statusFilter.value
        );

    displayedReservations =
        sortReservations(
            displayedReservations,
            sortOption.value
        );

    return displayedReservations;
}

// Display reservations.
function displayReservations() {
    const displayedReservations =
        getDisplayedReservations();

    reservationTableBody.innerHTML = "";

    displayedRecordCount.textContent =
        displayedReservations.length;

    if (displayedReservations.length === 0) {
        emptyMessage.style.display = "block";

        if (reservations.length === 0) {
            emptyMessage.textContent =
                "No reservation records are available.";
        } else {
            emptyMessage.textContent =
                "No reservation records match the selected criteria.";
        }

        return;
    }

    emptyMessage.style.display = "none";

    for (
        let index = 0;
        index < displayedReservations.length;
        index++
    ) {
        const row =
            createReservationRow(
                displayedReservations[index],
                index
            );

        reservationTableBody.appendChild(row);
    }
}

// Add reservation.
function addReservation(reservation) {
    reservations.push(reservation);
}

// Reset form.
function resetForm() {
    reservationForm.reset();

    editingReservationId = null;

    reservationIdInput.disabled =
        false;

    saveButton.textContent =
        "Add Reservation";

    amountPaidInput.value = "0";

    displayRoomInformation();

    message.textContent = "";
    message.className = "message";

    reservationIdInput.focus();
}

// Show reservation details.
function showReservationDetails(id) {
    const reservation =
        reservations.find(
            reservation =>
                reservation.id === id
        );

    if (!reservation) {
        return;
    }

    selectedReservationId = id;

    const reservationData = {
        id: reservation.id,
        guestName: reservation.guestName,
        contactNumber:
            reservation.contactNumber,
        email: reservation.email,
        roomType: reservation.roomType,
        ratePerNight:
            reservation.ratePerNight,
        checkInDate:
            reservation.checkInDate,
        checkOutDate:
            reservation.checkOutDate,
        numberOfNights:
            reservation.numberOfNights,
        numberOfGuests:
            reservation.numberOfGuests,
        services: reservation.services,
        discountType:
            reservation.discountType,
        discountRate:
            reservation.discountRate,
        roomCharge:
            reservation.roomCharge,
        serviceCharges:
            reservation.serviceCharges,
        discountAmount:
            reservation.discountAmount,
        subtotal: reservation.subtotal,
        taxAmount: reservation.taxAmount,
        totalBill: reservation.totalBill,
        amountPaid: reservation.amountPaid,
        balance: reservation.balance,
        paymentStatus:
            reservation.paymentStatus,
        reservationStatus:
            reservation.reservationStatus,
        paymentRemark:
            reservation.getPaymentRemark()
    };

    const keys =
        Object.keys(reservationData);

    const values =
        Object.values(reservationData);

    const entries =
        Object.entries(reservationData);

    const json =
        JSON.stringify(
            reservationData,
            null,
            2
        );

    objectOutput.textContent =
`RESERVATION DESCRIPTION
${reservation.getReservationSummary()}

GUEST SUMMARY
${reservation.getGuestSummary()}

PAYMENT REMARK
${reservation.getPaymentRemark()}

OBJECT KEYS
${JSON.stringify(keys, null, 2)}

OBJECT VALUES
${JSON.stringify(values, null, 2)}

OBJECT ENTRIES
${JSON.stringify(entries, null, 2)}

JSON OUTPUT
${json}`;

    displayReservations();

    showMessage(
        "Reservation details displayed.",
        "success"
    );
}

// Edit reservation.
function editReservation(id) {
    const reservation =
        reservations.find(
            reservation =>
                reservation.id === id
        );

    if (!reservation) {
        return;
    }

    const {
        guestName,
        contactNumber,
        email,
        roomType,
        checkInDate,
        checkOutDate,
        numberOfGuests,
        services,
        discountType,
        amountPaid,
        reservationStatus
    } = reservation;

    reservationIdInput.value =
        reservation.id;

    guestNameInput.value =
        guestName;

    contactNumberInput.value =
        contactNumber;

    emailInput.value =
        email;

    roomTypeInput.value =
        roomType;

    displayRoomInformation();

    checkInDateInput.value =
        checkInDate;

    checkOutDateInput.value =
        checkOutDate;

    numberOfGuestsInput.value =
        numberOfGuests;

    discountTypeInput.value =
        discountType;

    amountPaidInput.value =
        amountPaid;

    reservationStatusInput.value =
        reservationStatus;

    const serviceCheckboxes =
        document.querySelectorAll(
            'input[name="services"]'
        );

    for (const checkbox of serviceCheckboxes) {
        checkbox.checked =
            services.includes(checkbox.value);
    }

    editingReservationId =
        reservation.id;

    reservationIdInput.disabled =
        true;

    saveButton.textContent =
        "Update Reservation";

    displayBillingPreview({
        services:
            reservation.services,
        ratePerNight:
            reservation.ratePerNight,
        numberOfNights:
            reservation.numberOfNights,
        roomCharge:
            reservation.roomCharge,
        serviceCharges:
            reservation.serviceCharges,
        discountRate:
            reservation.discountRate,
        discountAmount:
            reservation.discountAmount,
        discountedRoomCharge:
            reservation.roomCharge -
            reservation.discountAmount,
        subtotal:
            reservation.subtotal,
        taxAmount:
            reservation.taxAmount,
        totalBill:
            reservation.totalBill,
        amountPaid:
            reservation.amountPaid,
        balance:
            reservation.balance,
        paymentStatus:
            reservation.paymentStatus
    });

    showMessage(
        "Edit the selected reservation.",
        "success"
    );

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Update reservation.
function updateReservation(
    id,
    newReservation
) {
    const index =
        reservations.findIndex(
            reservation =>
                reservation.id === id
        );

    if (index === -1) {
        return;
    }

    const existingReservation =
        reservations[index];

    const updatedReservation = {
        ...existingReservation,
        ...newReservation,
        id: existingReservation.id
    };

    reservations[index] =
        updatedReservation;
}

// Delete reservation.
function deleteReservation(id) {
    const reservation =
        reservations.find(
            reservation =>
                reservation.id === id
        );

    if (!reservation) {
        return;
    }

    const confirmed =
        confirm(
            `Delete the reservation of ` +
            `${reservation.guestName}?`
        );

    if (!confirmed) {
        return;
    }

    const index =
        reservations.findIndex(
            reservation =>
                reservation.id === id
        );

    reservations.splice(index, 1);

    saveReservations();

    if (selectedReservationId === id) {
        selectedReservationId = null;

        objectOutput.textContent =
            "No reservation is currently selected.";
    }

    if (editingReservationId === id) {
        resetForm();
        resetBillingPreview();
    }

    if (paymentReservationId === id) {
        closePaymentPanel();
    }

    refreshAllDisplays();

    showMessage(
        "Reservation deleted successfully.",
        "success"
    );
}

// Determine most reserved room.
function determineMostReservedRoom() {
    const roomCounts = {
        Standard: 0,
        Deluxe: 0,
        Family: 0,
        Suite: 0
    };

    for (const reservation of reservations) {
        if (
            roomCounts[
                reservation.roomType
            ] !== undefined
        ) {
            roomCounts[
                reservation.roomType
            ]++;
        }
    }

    let mostReservedRoom = "None";
    let highestCount = 0;

    for (const roomType in roomCounts) {
        if (
            roomCounts[roomType] >
            highestCount
        ) {
            highestCount =
                roomCounts[roomType];

            mostReservedRoom =
                roomType;
        }
    }

    return mostReservedRoom;
}

// Update dashboard.
function updateDashboard() {
    let confirmedCount = 0;
    let pendingCount = 0;
    let checkedInCount = 0;
    let checkedOutCount = 0;
    let totalExpectedRevenue = 0;
    let totalAmountPaid = 0;
    let outstandingBalance = 0;

    for (const reservation of reservations) {
        totalExpectedRevenue +=
            reservation.totalBill;

        totalAmountPaid +=
            reservation.amountPaid;

        outstandingBalance +=
            reservation.balance;

        if (
            reservation.paymentStatus ===
            "Fully Paid"
        ) {
            confirmedCount++;
        } else if (
            reservation.reservationStatus !==
            "Cancelled"
        ) {
            pendingCount++;
        }

        if (
            reservation.reservationStatus ===
            "Checked In"
        ) {
            checkedInCount++;
        }

        if (
            reservation.reservationStatus ===
            "Checked Out"
        ) {
            checkedOutCount++;
        }
    }

    document.getElementById(
        "dashboardTotalReservations"
    ).textContent =
        reservations.length;

    document.getElementById(
        "dashboardConfirmedReservations"
    ).textContent =
        confirmedCount;

    document.getElementById(
        "dashboardPendingReservations"
    ).textContent =
        pendingCount;

    document.getElementById(
        "dashboardCheckedIn"
    ).textContent =
        checkedInCount;

    document.getElementById(
        "dashboardCheckedOut"
    ).textContent =
        checkedOutCount;

    document.getElementById(
        "dashboardExpectedRevenue"
    ).textContent =
        formatCurrency(
            totalExpectedRevenue
        );

    document.getElementById(
        "dashboardAmountPaid"
    ).textContent =
        formatCurrency(
            totalAmountPaid
        );

    document.getElementById(
        "dashboardBalance"
    ).textContent =
        formatCurrency(
            outstandingBalance
        );

    document.getElementById(
        "dashboardMostReservedRoom"
    ).textContent =
        determineMostReservedRoom();
}

// Update reservation summary.
function updateSummary() {
    let totalReservedNights = 0;
    let totalGuests = 0;
    let totalRoomRevenue = 0;
    let totalServiceRevenue = 0;
    let totalDiscounts = 0;
    let totalTaxes = 0;
    let totalExpectedRevenue = 0;
    let totalAmountPaid = 0;
    let outstandingBalance = 0;

    let reservedCount = 0;
    let checkedInCount = 0;
    let checkedOutCount = 0;
    let cancelledCount = 0;

    let highestCost = 0;
    let highestCostGuest = "None";

    for (const reservation of reservations) {
        totalReservedNights +=
            reservation.numberOfNights;

        totalGuests +=
            reservation.numberOfGuests;

        totalRoomRevenue +=
            reservation.roomCharge;

        totalServiceRevenue +=
            reservation.serviceCharges;

        totalDiscounts +=
            reservation.discountAmount;

        totalTaxes +=
            reservation.taxAmount;

        totalExpectedRevenue +=
            reservation.totalBill;

        totalAmountPaid +=
            reservation.amountPaid;

        outstandingBalance +=
            reservation.balance;

        if (
            reservation.reservationStatus ===
            "Reserved"
        ) {
            reservedCount++;
        } else if (
            reservation.reservationStatus ===
            "Checked In"
        ) {
            checkedInCount++;
        } else if (
            reservation.reservationStatus ===
            "Checked Out"
        ) {
            checkedOutCount++;
        } else if (
            reservation.reservationStatus ===
            "Cancelled"
        ) {
            cancelledCount++;
        }

        if (
            reservation.totalBill >
            highestCost
        ) {
            highestCost =
                reservation.totalBill;

            highestCostGuest =
                reservation.guestName;
        }
    }

    document.getElementById(
        "summaryTotalReservations"
    ).textContent =
        reservations.length;

    document.getElementById(
        "summaryReservedNights"
    ).textContent =
        totalReservedNights;

    document.getElementById(
        "summaryTotalGuests"
    ).textContent =
        totalGuests;

    document.getElementById(
        "summaryRoomRevenue"
    ).textContent =
        formatCurrency(
            totalRoomRevenue
        );

    document.getElementById(
        "summaryServiceRevenue"
    ).textContent =
        formatCurrency(
            totalServiceRevenue
        );

    document.getElementById(
        "summaryDiscounts"
    ).textContent =
        formatCurrency(
            totalDiscounts
        );

    document.getElementById(
        "summaryTaxes"
    ).textContent =
        formatCurrency(
            totalTaxes
        );

    document.getElementById(
        "summaryExpectedRevenue"
    ).textContent =
        formatCurrency(
            totalExpectedRevenue
        );

    document.getElementById(
        "summaryAmountPaid"
    ).textContent =
        formatCurrency(
            totalAmountPaid
        );

    document.getElementById(
        "summaryOutstandingBalance"
    ).textContent =
        formatCurrency(
            outstandingBalance
        );

    document.getElementById(
        "summaryReservedRecords"
    ).textContent =
        reservedCount;

    document.getElementById(
        "summaryCheckedIn"
    ).textContent =
        checkedInCount;

    document.getElementById(
        "summaryCheckedOut"
    ).textContent =
        checkedOutCount;

    document.getElementById(
        "summaryCancelled"
    ).textContent =
        cancelledCount;

    document.getElementById(
        "summaryHighestCost"
    ).textContent =
        formatCurrency(
            highestCost
        );

    document.getElementById(
        "summaryHighestGuest"
    ).textContent =
        highestCostGuest;
}

// Refresh all displays.
function refreshAllDisplays() {
    displayReservations();
    updateDashboard();
    updateSummary();
}

// Display room information.
function displayRoomInformation() {
    const roomType =
        roomTypeInput.value;

    if (roomType === "") {
        roomInformation.textContent =
            "Select a room to view its rate and capacity.";

        roomInformation.className =
            "room-information";

        return;
    }

    const roomRate =
        getRoomRate(roomType);

    const roomCapacity =
        getRoomCapacity(roomType);

    roomInformation.textContent =
        `${roomType} Room: ` +
        `${formatCurrency(roomRate)} per night, ` +
        `maximum of ${roomCapacity} guest(s).`;

    roomInformation.className =
        "room-information active";
}

// Submit reservation form.
reservationForm.addEventListener(
    "submit",
    function (event) {
        event.preventDefault();

        const id =
            reservationIdInput.value.trim();

        const guestName =
            guestNameInput.value.trim();

        const contactNumber =
            contactNumberInput.value.trim();

        const email =
            emailInput.value.trim();

        const roomType =
            roomTypeInput.value;

        const checkInDate =
            checkInDateInput.value;

        const checkOutDate =
            checkOutDateInput.value;

        const numberOfGuests =
            Number(numberOfGuestsInput.value);

        const services =
            getSelectedServices();

        const discountType =
            discountTypeInput.value;

        const amountPaid =
            Number(amountPaidInput.value);

        const reservationStatus =
            reservationStatusInput.value;

        const ratePerNight =
            getRoomRate(roomType);

        const numberOfNights =
            calculateNumberOfNights(
                checkInDate,
                checkOutDate
            );

        const roomCharge =
            calculateRoomCharge(
                ratePerNight,
                numberOfNights
            );

        const serviceCharges =
            calculateServiceCharges(
                services,
                numberOfGuests,
                numberOfNights
            );

        const discountRate =
            getDiscountRate(discountType);

        const discountAmount =
            calculateDiscount(
                roomCharge,
                discountRate
            );

        const discountedRoomCharge =
            roomCharge - discountAmount;

        const subtotal =
            calculateSubtotal(
                roomCharge,
                discountAmount,
                serviceCharges
            );

        const taxAmount =
            calculateTax(subtotal);

        const totalBill =
            calculateTotalBill(
                subtotal,
                taxAmount
            );

        const validationMessage =
            validateInput(
                id,
                guestName,
                contactNumber,
                email,
                roomType,
                checkInDate,
                checkOutDate,
                numberOfGuests,
                amountPaid,
                reservationStatus,
                totalBill
            );

        if (validationMessage !== "") {
            showMessage(
                validationMessage,
                "error"
            );

            return;
        }

        const balance =
            calculateBalance(
                totalBill,
                amountPaid
            );

        const paymentStatus =
            determinePaymentStatus(
                amountPaid,
                totalBill
            );

        const reservation =
            createReservation(
                id,
                guestName,
                contactNumber,
                email,
                roomType,
                ratePerNight,
                checkInDate,
                checkOutDate,
                numberOfNights,
                numberOfGuests,
                services,
                discountType,
                discountRate,
                roomCharge,
                serviceCharges,
                discountAmount,
                subtotal,
                taxAmount,
                totalBill,
                amountPaid,
                balance,
                paymentStatus,
                reservationStatus
            );

        let successMessage;

        if (editingReservationId === null) {
            addReservation(reservation);

            successMessage =
                "Reservation added successfully.";
        } else {
            updateReservation(
                editingReservationId,
                reservation
            );

            successMessage =
                "Reservation updated successfully.";
        }

        saveReservations();
        refreshAllDisplays();

        displayBillingPreview({
            services,
            ratePerNight,
            numberOfNights,
            roomCharge,
            serviceCharges,
            discountRate,
            discountAmount,
            discountedRoomCharge,
            subtotal,
            taxAmount,
            totalBill,
            amountPaid,
            balance,
            paymentStatus
        });

        resetForm();

        showMessage(
            successMessage,
            "success"
        );
    }
);

// Clear form.
clearFormButton.addEventListener(
    "click",
    function () {
        resetForm();
        resetBillingPreview();
    }
);


// Open payment panel.
function openPaymentPanel(id) {
    const reservation =
        reservations.find(
            reservation =>
                reservation.id === id
        );

    if (!reservation) {
        return;
    }

    if (reservation.balance <= 0) {
        closePaymentPanel();

        showMessage(
            "This reservation is already fully paid.",
            "error"
        );

        return;
    }

    paymentReservationId = id;
    selectedReservationId = id;

    paymentReservationInfo.textContent =
        `${reservation.id} - ` +
        `${reservation.guestName}`;

    paymentCurrentPaid.textContent =
        formatCurrency(
            reservation.amountPaid
        );

    paymentCurrentBalance.textContent =
        formatCurrency(
            reservation.balance
        );

    additionalPaymentInput.value = "";

    paymentPanel.classList.add("active");

    displayReservations();

    additionalPaymentInput.focus();

    paymentPanel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    showMessage(
        "Enter the additional payment amount.",
        "success"
    );
}

// Close payment panel.
function closePaymentPanel() {
    paymentReservationId = null;

    additionalPaymentInput.value = "";

    paymentReservationInfo.textContent =
        "No reservation selected.";

    paymentCurrentPaid.textContent =
        "₱0.00";

    paymentCurrentBalance.textContent =
        "₱0.00";

    paymentPanel.classList.remove("active");
}

// Process additional payment.
function processPayment() {
    if (paymentReservationId === null) {
        showMessage(
            "Please select a reservation for payment.",
            "error"
        );

        return;
    }

    const index =
        reservations.findIndex(
            reservation =>
                reservation.id ===
                paymentReservationId
        );

    if (index === -1) {
        closePaymentPanel();
        return;
    }

    const reservation =
        reservations[index];

    const additionalPayment =
        Number(
            additionalPaymentInput.value
        );

    if (
        additionalPaymentInput.value === "" ||
        Number.isNaN(additionalPayment) ||
        additionalPayment <= 0
    ) {
        showMessage(
            "Additional payment must be greater than zero.",
            "error"
        );

        return;
    }

    if (
        additionalPayment >
        reservation.balance
    ) {
        showMessage(
            "Additional payment must not exceed " +
            `the current balance of ` +
            `${formatCurrency(reservation.balance)}.`,
            "error"
        );

        return;
    }

    const newAmountPaid =
        Number(
            (
                reservation.amountPaid +
                additionalPayment
            ).toFixed(2)
        );

    const newBalance =
        Math.max(
            0,
            Number(
                (
                    reservation.totalBill -
                    newAmountPaid
                ).toFixed(2)
            )
        );

    const newPaymentStatus =
        determinePaymentStatus(
            newAmountPaid,
            reservation.totalBill
        );

    const updatedReservation = {
        ...reservation,
        amountPaid: newAmountPaid,
        balance: newBalance,
        paymentStatus: newPaymentStatus
    };

    reservations[index] =
        updatedReservation;

    saveReservations();
    refreshAllDisplays();

    displayBillingPreview({
        services:
            updatedReservation.services,
        ratePerNight:
            updatedReservation.ratePerNight,
        numberOfNights:
            updatedReservation.numberOfNights,
        roomCharge:
            updatedReservation.roomCharge,
        serviceCharges:
            updatedReservation.serviceCharges,
        discountRate:
            updatedReservation.discountRate,
        discountAmount:
            updatedReservation.discountAmount,
        discountedRoomCharge:
            updatedReservation.roomCharge -
            updatedReservation.discountAmount,
        subtotal:
            updatedReservation.subtotal,
        taxAmount:
            updatedReservation.taxAmount,
        totalBill:
            updatedReservation.totalBill,
        amountPaid:
            updatedReservation.amountPaid,
        balance:
            updatedReservation.balance,
        paymentStatus:
            updatedReservation.paymentStatus
    });

    closePaymentPanel();

    showMessage(
        `Payment of ${formatCurrency(
            additionalPayment
        )} processed successfully.`,
        "success"
    );
}

// Handle table actions.
reservationTableBody.addEventListener(
    "click",
    function (event) {
        const button =
            event.target.closest("button");

        if (!button) {
            return;
        }

        const action =
            button.dataset.action;

        const id =
            button.dataset.id;

        if (action === "view") {
            showReservationDetails(id);
        } else if (action === "edit") {
            editReservation(id);
        } else if (action === "delete") {
            deleteReservation(id);
        } else if (action === "payment") {
            openPaymentPanel(id);
        }
    }
);

// Process payment button.
processPaymentButton.addEventListener(
    "click",
    function () {
        processPayment();
    }
);

// Cancel payment.
cancelPaymentButton.addEventListener(
    "click",
    function () {
        closePaymentPanel();

        message.textContent = "";
        message.className = "message";
    }
);

// Update search results.
searchInput.addEventListener(
    "input",
    function () {
        displayReservations();
    }
);

// Update room filter.
roomFilter.addEventListener(
    "change",
    function () {
        displayReservations();
    }
);

// Update payment filter.
paymentFilter.addEventListener(
    "change",
    function () {
        displayReservations();
    }
);

// Update status filter.
statusFilter.addEventListener(
    "change",
    function () {
        displayReservations();
    }
);

// Update sorting.
sortOption.addEventListener(
    "change",
    function () {
        displayReservations();
    }
);

// Reset search and filters.
resetFiltersButton.addEventListener(
    "click",
    function () {
        searchInput.value = "";
        roomFilter.value = "";
        paymentFilter.value = "";
        statusFilter.value = "";
        sortOption.value = "";

        displayReservations();

        searchInput.focus();
    }
);

// Export JSON.
exportJsonButton.addEventListener(
    "click",
    function () {
        exportAsJson();
    }
);

// Copy JSON.
copyJsonButton.addEventListener(
    "click",
    function () {
        copyJsonOutput();
    }
);

// Clear all data.
clearAllButton.addEventListener(
    "click",
    function () {
        clearAllReservations();
    }
);

// Update room information.
roomTypeInput.addEventListener(
    "change",
    function () {
        displayRoomInformation();
    }
);

loadReservations();
refreshAllDisplays();