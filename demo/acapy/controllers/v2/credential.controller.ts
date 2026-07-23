import BaseAgent from './agent.base';
import { Request, Response } from 'express';
import { apiFetch } from '../../utils/network-call';
import { getIssuedCredential, issueCredential } from '../../api_v2';

export class CredentialController extends BaseAgent {
  static async issueCredential(req: Request, res: Response) {
    const { connectionId, name, studentId, email, department } = req.body;

    if (!connectionId) {
      return res.status(400).send({ error: 'connectionId is required' });
    }
    if (!BaseAgent.credentialDefinitionId) {
      return res
        .status(400)
        .send({ error: 'credentialDefinitionId is required' });
    }

    if (!name || !studentId || !email || !department) {
      return res.status(400).send({
        error: 'name, studentId, email, and department are all required',
      });
    }

    const attributes = [
      { name: 'name', value: `${name}` },
      { name: 'studentId', value: `${studentId}` },
      { name: 'email', value: `${email}` },
      { name: 'department', value: `${department}` },
    ];

    try {
      console.log('issuing credential ....');
      const result = await apiFetch(issueCredential, 'POST', {
        connection_id: connectionId,
        credential_preview: {
          '@type': 'issue-credential/2.0/credential-preview',
          attributes,
        },
        filter: {
          indy: {
            cred_def_id: BaseAgent.credentialDefinitionId,
          },
        },
      });
      if (result) {
        res.status(200).send(result);
      } else {
        res.status(500).send({ error: 'issuing credential failed' });
      }
    } catch (error) {
      console.log('Error: ', JSON.stringify(error.message));
      res.status(500).send({ error: error.message });
    }
  }

  static async issuedCredential(req: Request, res: Response) {
    const { credentialId } = req.query;

    try {
      const result = await apiFetch(getIssuedCredential(credentialId), 'GET');
      if (result) {
        res.status(200).send(result);
      } else {
        res.status(500).send({ error: 'issuing credential failed' });
      }
    } catch (error) {
      res.status(500).send({ error: error.message });
    }
  }
}