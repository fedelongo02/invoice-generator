import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { theme } from "../../theme";

const AnteprimaContainer = styled.div`
  padding: 1rem;
  width: 100%;

  > h2 {
    margin-bottom: 1rem;
    font-size: 1.5rem;
    color: ${theme.colors.text.primary};
  }

  > div {
    overflow-x: auto;

    > table {
      width: 100%;
      border: 1px solid ${theme.colors.border.focus};
      border-collapse: collapse;

      > thead {
        > tr {
          > th {
            padding: 0.5rem;
            background-color: ${theme.colors.background.canvas};
            color: ${theme.colors.text.primary};
            border: 1px solid ${theme.colors.border.default};
            text-align: left;
          }
        }
      }

      > tbody {
        > tr {
          > td {
            padding: 0.5rem;
            border: 1px solid ${theme.colors.border.default};
          }
        }
      }
    }
  }
`;

interface AnteprimaProps {
  items: any[];
  invoiceNumber: number;
}

const Anteprima = ({ items, invoiceNumber }: AnteprimaProps) => {
  const { t } = useTranslation();
  return (
    <AnteprimaContainer>
      <h2>
        {t("invoice.title")} N. {invoiceNumber}
      </h2>
      <div>
        <table>
          <thead>
            <tr>
              <th>{t("invoice.quantity")}</th>
              <th>{t("invoice.description")}</th>
              <th>{t("invoice.unitPrice")}</th>
              <th>{t("invoice.subtotal")}</th>
              <th>{t("invoice.taxRate")}</th>
              <th>{t("invoice.taxAmount")}</th>
              <th>{t("invoice.total")}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td>{item.quantity}</td>
                <td>{item.description}</td>
                <td>{item.unitPrice}</td>
                <td>{item.subtotal} €</td>
                <td>{item.taxRate}%</td>
                <td>{item.taxAmount} €</td>
                <td>
                  <strong>{item.total} €</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AnteprimaContainer>
  );
};

export default Anteprima;
