import { LightningElement , api} from 'lwc';

export default class EngagementSummary extends LightningElement {
     @api recordId;

    handleClick() {
        alert('Acción ejecutada en ' + this.recordId);
    }
}