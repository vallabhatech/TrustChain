
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";

contract TrustChain is Ownable {

    struct Certificate {
        bytes32 certificateHash;
        uint256 issuedAt;
        bool revoked;
    }

    mapping(bytes32 => Certificate) public certificates;

    event CertificateIssued(
        bytes32 indexed certificateHash,
        uint256 issuedAt
    );

    event CertificateRevoked(
        bytes32 indexed certificateHash
    );

    constructor() Ownable(msg.sender) {}

    function issueCertificate(
        bytes32 _certificateHash
    ) external onlyOwner {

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
            issuedAt: block.timestamp,
            revoked: false
        });

        emit CertificateIssued(
            _certificateHash,
            block.timestamp
        );
    }

    function revokeCertificate(
        bytes32 _certificateHash
    ) external onlyOwner {

        require(
            certificates[_certificateHash].issuedAt != 0,
            "Certificate does not exist"
        );

        require(
            !certificates[_certificateHash].revoked,
            "Already revoked"
        );

        certificates[_certificateHash].revoked = true;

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
