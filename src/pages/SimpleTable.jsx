import { Container } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import "./SimpleTable.css";
import { useEffect, useState } from "react";
import axios from "axios";

import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Button from "react-bootstrap/Button";
import { Fragment } from "react";

const SimpleTable = () => {
  const [userData, setUserData] = useState([]);

  const [userInput, setUserInput] = useState();

  const [TotalProductValue,setProductValue]=useState(0)
  const [VarianceValue,setVariancevalue]=useState(0)

  useEffect(() => {
    axios
      .get("http://localhost:8000/rows")
      .then(function (response) {
        // handle success
        console.log(response);
        console.log(response.data);
        setUserData(response.data);
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })
      .finally(function () {
        // always executed
      });

      
  }, []);


  const handleAllocationPercent = (id) => {
    console.log("handleAllocationPercent",id);

  };


   

  const handleAllocationValue = () => {};

  return (
    <>
      <Container className="bodycontainer">
        <div className="container-section rounded">
          <Table striped bordered hover className="custom-row-padding">
            <thead>
              <tr>
                <th>Label</th>
                <th>Value</th>
                <th>Input</th>
                <th>Allocation %</th>
                <th>Allocation Val</th>
                <th>Variance %</th>
              </tr>
            </thead>
            <tbody className="p-1">
              {userData.map((item, index) => (
                <tr key={index}>
                  <td>{item.label}</td>
                  <td>{item.value}</td>
                  <td>
                    {" "}
                    <InputGroup>
                      <Form.Control
                      id={item.id}
                      name={item.id}
                        placeholder="Enter your value"
                        aria-label="priceValue"
                        aria-describedby="basic-addon1"
                        type="number"
                        onChange={(e) => setUserInput(e.target.value)}
                      />
                    </InputGroup>
                  </td>
                  <td className="">
                    <div className="d-flex justify-content-center">
                      <Button
                        type="button"
                        className="btn-sm"
                        variant="primary"
                        onClick={() => handleAllocationPercent()}
                      >
                        Allocation %
                      </Button>
                    </div>
                  </td>
                  <td>
                    {" "}
                    <div className="d-flex justify-content-center">
                      <Button
                        type="button"
                        className="btn-sm"
                        variant="primary"
                        onClick={() => handleAllocationValue()}
                      >
                        Allocation Value
                      </Button>
                    </div>
                  </td>

                  <td>{VarianceValue}%</td>
                </tr>
              ))}

              {userData.map((productItem, index) => (
                <Fragment key={index}>
                  {productItem.children.map((item, indexi) => (
                    <tr key={indexi}>
                      <td>--{item.label}</td>
                      <td>{item.value}</td>
                      <td>
                        <InputGroup>
                          <Form.Control
                            placeholder="Enter your value"
                            aria-label="priceValue"
                            aria-describedby="basic-addon1"
                            type="number"
                            onChange={(e) => setUserInput(e.target.value)}
                          />
                        </InputGroup>
                      </td>
                      <td>
                        <div className="d-flex justify-content-center">
                          <Button
                            type="button"
                            className="btn-sm"
                            variant="primary"
                            onClick={() => handleAllocationPercent()}
                          >
                            Allocation %
                          </Button>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex justify-content-center">
                          <Button
                            type="button"
                            className="btn-sm"
                            variant="primary"
                            onClick={() => handleAllocationPercent()}
                          >
                            Allocation Value
                          </Button>
                        </div>
                      </td>
                      <td>{VarianceValue}%</td>
                    </tr>
                  ))}
                </Fragment>
              ))}

              
            </tbody>
          </Table>
        </div>
      </Container>
    </>
  );
};

export default SimpleTable;
