
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";

contract TrustChain is Ownable {

    struct College {
        string name;
        bool isRegistered;
    }

    struct Certificate {
        bytes32 certificateHash;
        address issuedBy;
        uint256 issuedAt;
        bool revoked;
    }

    mapping(address => College) public colleges;

    mapping(bytes32 => Certificate) public certificates;

    event CollegeRegistered(
        address indexed collegeAddress,
        string name
    );

    event CertificateIssued(
        bytes32 indexed certificateHash,
        address indexed issuedBy,
        uint256 issuedAt
    );

    event CertificateRevoked(
        bytes32 indexed certificateHash
    );

    constructor() Ownable(msg.sender) {}

    modifier onlyRegisteredCollege() {
        require(
            colleges[msg.sender].isRegistered,
            "College not registered"
        );
        _;
    }

    function registerCollege(
        address _collegeAddress,
        string calldata _name
    ) external onlyOwner {

        require(
            _collegeAddress != address(0),
            "Invalid address"
        );

        require(
            !colleges[_collegeAddress].isRegistered,
            "College already registered"
        );

        colleges[_collegeAddress] = College({
            name: _name,
            isRegistered: true
        });

        emit CollegeRegistered(_collegeAddress, _name);
    }

    function issueCertificate(
        bytes32 _certificateHash
    ) external onlyRegisteredCollege {

        require(
            _certificateHash != bytes32(0),
            "Invalid certificate hash"
        );

        require(
            certificates[_certificateHash].issuedAt == 0,
            "Certificate already exists"
        );

        certificates[_certificateHash] = Certificate({
            certificateHash: _certificateHash,
            issuedBy: msg.sender,
            issuedAt: block.timestamp,
            revoked: false
        });

        emit CertificateIssued(
            _certificateHash,
            msg.sender,
            block.timestamp
        );
    }

    function revokeCertificate(
        bytes32 _certificateHash
    ) external {

        Certificate storage cert =
            certificates[_certificateHash];

        require(
            cert.issuedAt != 0,
            "Certificate does not exist"
        );

        require(
            cert.issuedBy == msg.sender,
            "Not issuing college"
        );

        require(!cert.revoked, "Already revoked");

        cert.revoked = true;

        emit CertificateRevoked(_certificateHash);
    }

    function verifyCertificate(
        bytes32 _certificateHash
    ) external view returns (bool) {

        Certificate memory cert =
            certificates[_certificateHash];

        return (
            cert.issuedAt != 0 &&
            !cert.revoked
        );
    }
}
