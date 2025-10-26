import React, { useContext, useState } from 'react'
import './app.css'

var AccountContextMemory = React.createContext()

function InsurenceDetails(){
    var details = {
        offer : '20% discount',
        type : 'Health Insurence',
        org : 'LIC'
    }
    return(
        <>
            <ul>
                <li className='title'>Insurence Details</li>
                <li>Offer : {details.offer}</li>
                <li>Insurence Type : {details.type}</li>
                <li>Insurence Type : {details.org}</li>
            </ul>
        </>
    )
}


function AccountStatement(){
    var contextRef = useContext(AccountContextMemory)
    console.log(contextRef)
    var accountStatementDetails = [
        {
            transactionType : 'debit',
            amount : 50000,
            date : '15-10-25'
        },
        {
            transactionType : 'credit',
            amount : 530000,
            date : '17-10-25'
        },
        {
            transactionType : 'debit',
            amount : 50000,
            date : '19-10-25'
        }
    ]
    return(
        <>
            <b>The Current Account Balance - {contextRef}</b>
            <table className='table table-bordered'>
                <thead>
                    <tr>
                        <th>Sno</th>
                        <th>Transaction Type</th>
                        <th>Amount</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        accountStatementDetails.map((transaction, index) =>(
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{transaction.transactionType}</td>
                                <td>{transaction.amount}</td>
                                <td>{transaction.date}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    )
}

export function ContextMemoryDemo() {
    var accountDetails = {
        name : 'Lokesh Varma',
        accountBalance : 13400000000,
        accountType : 'Current'
    }
    return(
        <>
            <h3>User Account Details Page</h3>
            <ul>
                <li className="title">Account details</li>
                <li>Account Holder name - {accountDetails.name}</li>
                <li>Account Balance - {accountDetails.accountBalance}</li>
                <li>Account Type - {accountDetails.accountType}</li>
            </ul>
            <hr/>
            <AccountContextMemory.Provider value = {accountDetails.accountBalance}>
                <AccountStatement></AccountStatement>
            </AccountContextMemory.Provider>
            <hr/>
            <InsurenceDetails></InsurenceDetails>
        </>
    )
}