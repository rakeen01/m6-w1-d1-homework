import React, { useState, useEffect } from 'react';
import { Button, Container, Form, FormGroup, Label, Input } from 'reactstrap';
import AppNavbar from './Navbar';
import { Link, useParams, useNavigate } from 'react-router-dom';

function InventoryEdit() {
    const blankInventory = {
        prodname: '',
        qty: '',
        price: '',
        status: ''
    };

    const [formValues, setFormValues] = useState(blankInventory);
    const [busy, setBusy] = useState(true);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const loadInventory = async () => {
            if (id !== 'new') {
                const response = await fetch(`/api/inventory/${id}`);
                const record = await response.json();
                setFormValues(record);
            }
            setBusy(false);
        };
        loadInventory();
    }, [id]);

    const handleFieldChange = ({ target: { name, value } }) => {
        setFormValues(currentValues => ({ ...currentValues, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setBusy(true);

        await fetch('/api/inventory', {
            method: formValues._id ? 'PUT' : 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formValues),
        });
        navigate('/inventories');
    };

    const title = <h2 className="mt-3">
        {formValues._id ? 'Edit Inventory' : 'Add Inventory'}</h2>;

    return (
        <div>
            <AppNavbar />
            <Container fluid>
                {title}
                <Form onSubmit={handleSubmit}>
                    <FormGroup>
                        <Label for="prodname">Product Name</Label>
                        <Input type="text" name="prodname" id="prodname" value={formValues.prodname || ''} onChange={handleFieldChange} autoComplete="prodname-name" />
                    </FormGroup>
                    <FormGroup>
                        <Label for="qty">Quantity</Label>
                        <Input type="number" name="qty" id="qty" value={formValues.qty || ''} onChange={handleFieldChange} autoComplete="qty-name" />
                    </FormGroup>
                    <FormGroup>
                        <Label for="price">Price</Label>
                        <Input type="number" name="price" id="price" value={formValues.price || ''} onChange={handleFieldChange} autoComplete="price-name" />
                    </FormGroup>
                    <FormGroup>
                        <Label for="status">Status</Label>
                        <Input type="select" name="status" id="status" value={formValues.status || ''} onChange={handleFieldChange} autoComplete="status-name">
                            <option value="">Select Status</option>
                            <option value="S">S</option>
                            <option value="R">R</option>
                            <option value="T">T</option>
                        </Input>
                    </FormGroup>
                    <Button color="success" type="submit" disabled={busy}>
                        {busy ? 'Saving...' : 'Save'}
                    </Button>{' '}
                    <Button color="secondary" tag={Link} to="/inventories">Cancel</Button>
                </Form>
            </Container>
        </div>
    );
}

export default InventoryEdit;
