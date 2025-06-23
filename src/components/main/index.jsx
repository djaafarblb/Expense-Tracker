import { Button, Flex, GridItem, Heading, useDisclosure } from "@chakra-ui/react";
import Summary from "../summary";
import ExpenseView from "../expenseview";
import { useContext, useEffect } from "react";
import { GlobalContext } from "../../context";



export default function Main(){
    const {isOpen, onOpen, onClose} = useDisclosure()
    const {totalExpense,setTotalExpense,allTransactions, totalIncome, setTotalIncome} = useContext(GlobalContext)

    useEffect(()=>{
        let income = 1000;
        let expense = 500;
        allTransactions.forEach(item => {
            item.type ==='income'? income = income + parseFloat(item.amount) : expense = expense + parseFloat(item.amount)
        });
        setTotalExpense(expense)
        setTotalIncome(income)
    },[allTransactions])


    return (
        <Flex textAlign={'center'} flexDirection={'column'} pr={'5'} pl={'5'}>
            <Flex alignItems={'center'} justifyContent={'space-between'} mt={'12'}>
                <Heading color={'blue.400'} display={['none', 'block','block', 'block', 'block']}>
                    Expense Tracker
                </Heading>
                <Flex alignItems={'center'}>
                    <Button  onClick={onOpen} bg={'blue.300'} color={'black'} ml={'4'}>
                        Add New Transaction
                    </Button>
                </Flex>
            </Flex>
            <Summary totalExpense={totalExpense} totalIncome={totalIncome}  isOpen={isOpen} onClose={onClose}></Summary>
            <Flex w={'full'} alignItems={'center'} justifyContent={'space-evenly'} flexDirection={['column', 'column', 'column', 'row', 'row']}>
                <ExpenseView data={allTransactions.filter(item=> item.type==='expense')}
                    type={'expense'}/>
                <ExpenseView data={allTransactions.filter(item=> item.type==='income')}
                    type={'income'}/>
            </Flex>
        </Flex>
    )
}