// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract EventTicket is ERC721, Ownable {
    uint256 public nextTicketId = 1;

    struct Event {
        string name;
        uint256 price;
        uint256 maxSupply;
        uint256 sold;
    }

    struct Purchase {
        address buyer;
        uint256 eventId;
        uint256 ticketId;
        uint256 timestamp;
    }

    mapping(uint256 => Event) public events;
    mapping(uint256 => bool) public hasBought;

    uint256 public nextEventId = 1;
    Purchase[] public purchases;

    constructor() ERC721("EventTicketNFT", "ETN") { }

    function createEvent(
        string memory _name,
        uint256 _price,
        uint256 _maxSupply
    ) public onlyOwner {
        require(_maxSupply > 0, "Max supply must be > 0");

        events[nextEventId] = Event(_name, _price, _maxSupply, 0);
        nextEventId++;
    }

    function buyTicket(uint256 eventId) public payable {
        Event storage e = events[eventId];

        require(e.maxSupply > 0, "Event Tidak Tersedia");
        require(e.sold < e.maxSupply, "Ticket Sudah Habis Terjual");
        require(msg.value == e.price, "Saldo ETH tidak tepat");

        uint256 key = ticketKey(msg.sender, eventId);

        uint256 ticketId = nextTicketId;
        _safeMint(msg.sender, ticketId);

        nextTicketId++;
        e.sold++;
        hasBought[key] = true;

        purchases.push(Purchase({
            buyer: msg.sender,
            eventId: eventId,
            ticketId: ticketId,
            timestamp: block.timestamp
        }));
    }

    function ticketKey(address buyer, uint256 eventId)
        internal
        pure
        returns (uint256)
    {
        return uint256(keccak256(abi.encodePacked(buyer, eventId)));
    }

    function withdraw(address payable _to) public onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No balance");
        _to.transfer(balance);
    }

    function getUserTickets(address user)
        public
        view
        returns (Purchase[] memory)
    {
        uint256 count = 0;

        // hitung jumlah pembelian user
        for (uint256 i = 0; i < purchases.length; i++) {
            if (purchases[i].buyer == user) {
                count++;
            }
        }

        Purchase[] memory result = new Purchase[](count);
        uint256 index = 0;

        for (uint256 i = 0; i < purchases.length; i++) {
            if (purchases[i].buyer == user) {
                result[index] = purchases[i];
                index++;
            }
        }

        return result;
    }
}