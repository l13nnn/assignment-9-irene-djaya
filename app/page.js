import React from "react";
import {Row, Col} from "antd";

export default function GridBasic() {
  return (
    <div style={{ padding: "20px" }}>
      <Row gutter={16}>
        <Col span={6}>
          <div style={{ background: "pink", padding: "16px", textAlign: "center" }}>
            <h1>Menu</h1>
          </div>
        </Col>
        <Col span={12}>
          <div style={{ background: "red", padding: "16px", textAlign: "center" }}>
            <h1>Content</h1>
          </div>
        </Col>
        <Col span={6}>
          <div style={{ background: "lightblue", padding: "16px", textAlign: "center" }}>
            <h1>Sidebar</h1>
          </div>
        </Col>
      </Row>
    </div>
  );
}