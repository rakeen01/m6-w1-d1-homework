import React, { Component } from 'react';
import { Button, ButtonGroup, Container, Table } from 'reactstrap';
import AppNavbar from './Navbar';
import { Link } from 'react-router-dom';

class InventoryList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            items: [],
            loading: true
        };
    }

    componentDidMount() {
        this.loadInventories();
    }

    loadInventories = async () => {
        this.setState({ loading: true });
        const response = await fetch('/api/inventories');
        const items = await response.json();
        this.setState({ items, loading: false });
    }

    handleDelete = async (id) => {
        await fetch(`/api/inventory/${id}`, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });
        console.log("Deleted inventory with id: " + id);
        const filteredItems = this.state.items.filter(({ _id }) => _id !== id);
        this.setState({ items: filteredItems });
    }

    render() {
        const { items, loading } = this.state;
        if (loading) {
            return <p>Loading...</p>;
        }
        const rows = items.map(item => {
            return <tr key={item._id}>
                <td style={{ whiteSpace: 'nowrap' }}>{item.prodname}</td>
                <td>{item.qty}</td>
                <td>{item.price}</td>
                <td>{item.status}</td>
                <td>
                    <ButtonGroup>
                        <Button className="m-1" size="sm" color="primary" tag={Link} to={`/inventories/${item._id}`}>Edit</Button>
                        <Button className="m-1" size="sm" color="danger" onClick={() => this.handleDelete(item._id)}>Delete</Button>
                    </ButtonGroup>
                </td>
            </tr>;
        });
        return (
            <div>
                <AppNavbar />
                <Container fluid>
                    <div className="float-right">
                        <Button className="m-2" color="success" tag={Link} to="/inventories/new">Add Inventory</Button>
                    </div>
                    <h3>Inventory List</h3>
                    <Table className="mt-4">
                        <thead>
                            <tr>
                                <th width="20%">Product Name</th>
                                <th width="10%">Quantity</th>
                                <th width="10%">Price</th>
                                <th width="10%">Status</th>
                                <th width="10%">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows}
                        </tbody>
                    </Table>
                </Container>
            </div>
        );
    }
}

export default InventoryList;
