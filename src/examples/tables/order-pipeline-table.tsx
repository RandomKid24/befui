import { OrderPipelineTable } from '@/components/ui/order-pipeline-table';

const stages = ['Quote', 'Negotiation', 'Terms approval', 'Contract', 'Delivery'];

export default function OrderPipelineTableDemo() {
  return (
    <OrderPipelineTable
      className="w-[60rem] max-w-full"
      stages={stages}
      onView={() => {}}
      onEdit={() => {}}
      onDelete={() => {}}
      orders={[
        { id: '1', ref: '#130', customer: 'Rahul Verma', customerNote: 'Verma Textiles', value: '₹75,91,000', valueNote: '12 items · Net 30', stage: 3, daysInStage: 2, owner: 'Vivek Joshi', due: 'In 6 days', dueTone: 'ok' },
        { id: '2', ref: '#125', customer: 'Ravi Negi', customerNote: 'Negi Agro', value: '₹82,18,000', valueNote: '4 items · Advance', stage: 5, owner: 'Priyanka Shah', due: 'Delivered', dueTone: 'ok' },
        { id: '3', ref: '#126', customer: 'Meera Chatterjee', customerNote: 'Chatterjee Pharma', value: '₹2,19,29,000', valueNote: '30 items · Net 45', stage: 2, daysInStage: 7, owner: 'Amit Verma', due: 'In 2 days', dueTone: 'soon' },
        { id: '4', ref: '#135', customer: 'Priya Iyer', customerNote: 'Iyer Foods', value: '₹1,65,73,000', valueNote: '8 items · Net 30', stage: 1, daysInStage: 1, owner: 'Neha Gupta', due: 'In 12 days', dueTone: 'ok' },
        { id: '5', ref: '#116', customer: 'Sneha Kapoor', customerNote: 'Kapoor Steel', value: '₹8,60,00,000', valueNote: '64 items · Net 60', stage: 2, daysInStage: 14, owner: 'Aditya Rao', due: '3 days late', dueTone: 'late' },
      ]}
    />
  );
}
