// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

/**
 * @dev Contract module that helps prevent reentrancy attacks.
 * FLATTENED: This code is included directly to avoid import errors.
 */
abstract contract ReentrancyGuard {
    uint256 private constant _NOT_ENTERED = 1;
    uint256 private constant _ENTERED = 2;
    uint256 private _status;

    constructor() {
        _status = _NOT_ENTERED;
    }

    modifier nonReentrant() {
        require(_status != _ENTERED, "ReentrancyGuard: reentrant call");
        _status = _ENTERED;
        _;
        _status = _NOT_ENTERED;
    }
}

/*
This new contract is deployed by the CLIENT *after* they select a freelancer.
The constructor immediately locks in the client, freelancer, and arbiter.
The 'msg.value' (the money sent) becomes the jobAmount.
State starts at FUNDED.
*/
contract Escrow is ReentrancyGuard {

    // --- State Variables ---
    address public client;
    address public freelancer;
    address public arbiter;
    uint public jobAmount;

    enum State { FUNDED, COMPLETED, RELEASED, DISPUTED }
    State public currentState;

    // --- Events ---
    event ContractFunded(address indexed client, address indexed freelancer, uint amount);
    event WorkSubmitted(address indexed freelancer);
    event FundsReleased(address indexed freelancer, uint amount);
    event DisputeRaised(address indexed by);

    // --- Modifiers ---
    modifier onlyClient() {
        require(msg.sender == client, "Only client can call this");
        _;
    }

    modifier onlyFreelancer() {
        require(msg.sender == freelancer, "Only freelancer can call this");
        _;
    }

    modifier onlyArbiter() {
        require(msg.sender == arbiter, "Only arbiter can call this");
        _;
    }

    // --- Constructor ---
    // Deployed BY the client, who also sends the funds.
    constructor(address _freelancer, address _arbiter) payable {
        client = msg.sender;
        freelancer = _freelancer;
        arbiter = _arbiter;
        jobAmount = msg.value; // Job amount is the money sent with the transaction
        
        require(jobAmount > 0, "Must fund with more than 0");

        currentState = State.FUNDED;
        emit ContractFunded(client, freelancer, jobAmount);
    }

    // --- Freelancer Submits Work ---
    function submitWork() public onlyFreelancer nonReentrant {
        require(currentState == State.FUNDED, "Job is not in a FUNDED state");
        
        currentState = State.COMPLETED;
        emit WorkSubmitted(freelancer);
    }

    // --- Client Releases Funds ---
    function releaseFunds() public onlyClient nonReentrant {
        require(currentState == State.COMPLETED, "Work has not been submitted by freelancer");
        
        currentState = State.RELEASED;
        (bool success, ) = freelancer.call{value: jobAmount}("");
        require(success, "Failed to send payment");
        emit FundsReleased(freelancer, jobAmount);
    }

    // --- Dispute ---
    function raiseDispute() public nonReentrant {
        require(msg.sender == client || msg.sender == freelancer, "Only parties can dispute");
        require(currentState == State.FUNDED || currentState == State.COMPLETED, "Invalid state for dispute");

        currentState = State.DISPUTED;
        emit DisputeRaised(msg.sender);
    }
}