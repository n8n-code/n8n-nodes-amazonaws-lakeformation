import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Add LF Tags To Resource",
					"value": "Add LF Tags To Resource",
					"action": "Add LF Tags To Resource",
					"description": "Attaches one or more LF-tags to an existing resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/AddLFTagsToResource"
						}
					}
				},
				{
					"name": "Assume Decorated Role With SAML",
					"value": "Assume Decorated Role With SAML",
					"action": "Assume Decorated Role With SAML",
					"description": "<p>Allows a caller to assume an IAM role decorated as the SAML user specified in the SAML assertion included in the request. This decoration allows Lake Formation to enforce access policies against the SAML users and groups. This API operation requires SAML federation setup in the caller’s account as it can only be called with valid SAML assertions. Lake Formation does not scope down the permission of the assumed role. All permissions attached to the role via the SAML federation setup will be included in the role session. </p> <p> This decorated role is expected to access data in Amazon S3 by getting temporary access from Lake Formation which is authorized via the virtual API <code>GetDataAccess</code>. Therefore, all SAML roles that can be assumed via <code>AssumeDecoratedRoleWithSAML</code> must at a minimum include <code>lakeformation:GetDataAccess</code> in their role policies. A typical IAM policy attached to such a role would look as follows: </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/AssumeDecoratedRoleWithSAML"
						}
					}
				},
				{
					"name": "Batch Grant Permissions",
					"value": "Batch Grant Permissions",
					"action": "Batch Grant Permissions",
					"description": "Batch operation to grant permissions to the principal.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/BatchGrantPermissions"
						}
					}
				},
				{
					"name": "Batch Revoke Permissions",
					"value": "Batch Revoke Permissions",
					"action": "Batch Revoke Permissions",
					"description": "Batch operation to revoke permissions from the principal.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/BatchRevokePermissions"
						}
					}
				},
				{
					"name": "Cancel Transaction",
					"value": "Cancel Transaction",
					"action": "Cancel Transaction",
					"description": "Attempts to cancel the specified transaction. Returns an exception if the transaction was previously committed.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CancelTransaction"
						}
					}
				},
				{
					"name": "Commit Transaction",
					"value": "Commit Transaction",
					"action": "Commit Transaction",
					"description": "Attempts to commit the specified transaction. Returns an exception if the transaction was previously aborted. This API action is idempotent if called multiple times for the same transaction.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CommitTransaction"
						}
					}
				},
				{
					"name": "Create Data Cells Filter",
					"value": "Create Data Cells Filter",
					"action": "Create Data Cells Filter",
					"description": "Creates a data cell filter to allow one to grant access to certain columns on certain rows.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CreateDataCellsFilter"
						}
					}
				},
				{
					"name": "Create LF Tag",
					"value": "Create LF Tag",
					"action": "Create LF Tag",
					"description": "Creates an LF-tag with the specified name and values.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CreateLFTag"
						}
					}
				},
				{
					"name": "Delete Data Cells Filter",
					"value": "Delete Data Cells Filter",
					"action": "Delete Data Cells Filter",
					"description": "Deletes a data cell filter.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DeleteDataCellsFilter"
						}
					}
				},
				{
					"name": "Delete LF Tag",
					"value": "Delete LF Tag",
					"action": "Delete LF Tag",
					"description": "Deletes the specified LF-tag given a key name. If the input parameter tag key was not found, then the operation will throw an exception. When you delete an LF-tag, the <code>LFTagPolicy</code> attached to the LF-tag becomes invalid. If the deleted LF-tag was still assigned to any resource, the tag policy attach to the deleted LF-tag will no longer be applied to the resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DeleteLFTag"
						}
					}
				},
				{
					"name": "Delete Objects On Cancel",
					"value": "Delete Objects On Cancel",
					"action": "Delete Objects On Cancel",
					"description": "<p>For a specific governed table, provides a list of Amazon S3 objects that will be written during the current transaction and that can be automatically deleted if the transaction is canceled. Without this call, no Amazon S3 objects are automatically deleted when a transaction cancels. </p> <p> The Glue ETL library function <code>write_dynamic_frame.from_catalog()</code> includes an option to automatically call <code>DeleteObjectsOnCancel</code> before writes. For more information, see <a href=\"https://docs.aws.amazon.com/lake-formation/latest/dg/transactions-data-operations.html#rolling-back-writes\">Rolling Back Amazon S3 Writes</a>. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DeleteObjectsOnCancel"
						}
					}
				},
				{
					"name": "Deregister Resource",
					"value": "Deregister Resource",
					"action": "Deregister Resource",
					"description": "<p>Deregisters the resource as managed by the Data Catalog.</p> <p>When you deregister a path, Lake Formation removes the path from the inline policy attached to your service-linked role.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DeregisterResource"
						}
					}
				},
				{
					"name": "Describe Resource",
					"value": "Describe Resource",
					"action": "Describe Resource",
					"description": "Retrieves the current data access role for the given resource registered in Lake Formation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DescribeResource"
						}
					}
				},
				{
					"name": "Describe Transaction",
					"value": "Describe Transaction",
					"action": "Describe Transaction",
					"description": "Returns the details of a single transaction.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DescribeTransaction"
						}
					}
				},
				{
					"name": "Extend Transaction",
					"value": "Extend Transaction",
					"action": "Extend Transaction",
					"description": "<p>Indicates to the service that the specified transaction is still active and should not be treated as idle and aborted.</p> <p>Write transactions that remain idle for a long period are automatically aborted unless explicitly extended.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ExtendTransaction"
						}
					}
				},
				{
					"name": "Get Data Cells Filter",
					"value": "Get Data Cells Filter",
					"action": "Get Data Cells Filter",
					"description": "Returns a data cells filter.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetDataCellsFilter"
						}
					}
				},
				{
					"name": "Get Data Lake Settings",
					"value": "Get Data Lake Settings",
					"action": "Get Data Lake Settings",
					"description": "Retrieves the list of the data lake administrators of a Lake Formation-managed data lake. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetDataLakeSettings"
						}
					}
				},
				{
					"name": "Get Effective Permissions For Path",
					"value": "Get Effective Permissions For Path",
					"action": "Get Effective Permissions For Path",
					"description": "Returns the Lake Formation permissions for a specified table or database resource located at a path in Amazon S3. <code>GetEffectivePermissionsForPath</code> will not return databases and tables if the catalog is encrypted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetEffectivePermissionsForPath"
						}
					}
				},
				{
					"name": "Get LF Tag",
					"value": "Get LF Tag",
					"action": "Get LF Tag",
					"description": "Returns an LF-tag definition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetLFTag"
						}
					}
				},
				{
					"name": "Get Query State",
					"value": "Get Query State",
					"action": "Get Query State",
					"description": "Returns the state of a query previously submitted. Clients are expected to poll <code>GetQueryState</code> to monitor the current state of the planning before retrieving the work units. A query state is only visible to the principal that made the initial call to <code>StartQueryPlanning</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetQueryState"
						}
					}
				},
				{
					"name": "Get Query Statistics",
					"value": "Get Query Statistics",
					"action": "Get Query Statistics",
					"description": "Retrieves statistics on the planning and execution of a query.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetQueryStatistics"
						}
					}
				},
				{
					"name": "Get Resource LF Tags",
					"value": "Get Resource LF Tags",
					"action": "Get Resource LF Tags",
					"description": "Returns the LF-tags applied to a resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetResourceLFTags"
						}
					}
				},
				{
					"name": "Get Table Objects",
					"value": "Get Table Objects",
					"action": "Get Table Objects",
					"description": "Returns the set of Amazon S3 objects that make up the specified governed table. A transaction ID or timestamp can be specified for time-travel queries.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetTableObjects"
						}
					}
				},
				{
					"name": "Get Temporary Glue Partition Credentials",
					"value": "Get Temporary Glue Partition Credentials",
					"action": "Get Temporary Glue Partition Credentials",
					"description": "This API is identical to <code>GetTemporaryTableCredentials</code> except that this is used when the target Data Catalog resource is of type Partition. Lake Formation restricts the permission of the vended credentials with the same scope down policy which restricts access to a single Amazon S3 prefix.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetTemporaryGluePartitionCredentials"
						}
					}
				},
				{
					"name": "Get Temporary Glue Table Credentials",
					"value": "Get Temporary Glue Table Credentials",
					"action": "Get Temporary Glue Table Credentials",
					"description": "Allows a caller in a secure environment to assume a role with permission to access Amazon S3. In order to vend such credentials, Lake Formation assumes the role associated with a registered location, for example an Amazon S3 bucket, with a scope down policy which restricts the access to a single prefix.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetTemporaryGlueTableCredentials"
						}
					}
				},
				{
					"name": "Get Work Unit Results",
					"value": "Get Work Unit Results",
					"action": "Get Work Unit Results",
					"description": "Returns the work units resulting from the query. Work units can be executed in any order and in parallel. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetWorkUnitResults"
						}
					}
				},
				{
					"name": "Get Work Units",
					"value": "Get Work Units",
					"action": "Get Work Units",
					"description": "Retrieves the work units generated by the <code>StartQueryPlanning</code> operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetWorkUnits"
						}
					}
				},
				{
					"name": "Grant Permissions",
					"value": "Grant Permissions",
					"action": "Grant Permissions",
					"description": "<p>Grants permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3.</p> <p>For information about permissions, see <a href=\"https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html\">Security and Access Control to Metadata and Data</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GrantPermissions"
						}
					}
				},
				{
					"name": "List Data Cells Filter",
					"value": "List Data Cells Filter",
					"action": "List Data Cells Filter",
					"description": "Lists all the data cell filters on a table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ListDataCellsFilter"
						}
					}
				},
				{
					"name": "List LF Tags",
					"value": "List LF Tags",
					"action": "List LF Tags",
					"description": "Lists LF-tags that the requester has permission to view. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ListLFTags"
						}
					}
				},
				{
					"name": "List Permissions",
					"value": "List Permissions",
					"action": "List Permissions",
					"description": "<p>Returns a list of the principal permissions on the resource, filtered by the permissions of the caller. For example, if you are granted an ALTER permission, you are able to see only the principal permissions for ALTER.</p> <p>This operation returns only those permissions that have been explicitly granted.</p> <p>For information about permissions, see <a href=\"https://docs-aws.amazon.com/lake-formation/latest/dg/security-data-access.html\">Security and Access Control to Metadata and Data</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ListPermissions"
						}
					}
				},
				{
					"name": "List Resources",
					"value": "List Resources",
					"action": "List Resources",
					"description": "Lists the resources registered to be managed by the Data Catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ListResources"
						}
					}
				},
				{
					"name": "List Table Storage Optimizers",
					"value": "List Table Storage Optimizers",
					"action": "List Table Storage Optimizers",
					"description": "Returns the configuration of all storage optimizers associated with a specified table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ListTableStorageOptimizers"
						}
					}
				},
				{
					"name": "List Transactions",
					"value": "List Transactions",
					"action": "List Transactions",
					"description": "<p>Returns metadata about transactions and their status. To prevent the response from growing indefinitely, only uncommitted transactions and those available for time-travel queries are returned.</p> <p>This operation can help you identify uncommitted transactions or to get information about transactions.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ListTransactions"
						}
					}
				},
				{
					"name": "Put Data Lake Settings",
					"value": "Put Data Lake Settings",
					"action": "Put Data Lake Settings",
					"description": "<p>Sets the list of data lake administrators who have admin privileges on all resources managed by Lake Formation. For more information on admin privileges, see <a href=\"https://docs.aws.amazon.com/lake-formation/latest/dg/lake-formation-permissions.html\">Granting Lake Formation Permissions</a>.</p> <p>This API replaces the current list of data lake admins with the new list being passed. To add an admin, fetch the current list and add the new admin to that list and pass that list in this API.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/PutDataLakeSettings"
						}
					}
				},
				{
					"name": "Register Resource",
					"value": "Register Resource",
					"action": "Register Resource",
					"description": "<p>Registers the resource as managed by the Data Catalog.</p> <p>To add or update data, Lake Formation needs read/write access to the chosen Amazon S3 path. Choose a role that you know has permission to do this, or choose the AWSServiceRoleForLakeFormationDataAccess service-linked role. When you register the first Amazon S3 path, the service-linked role and a new inline policy are created on your behalf. Lake Formation adds the first path to the inline policy and attaches it to the service-linked role. When you register subsequent paths, Lake Formation adds the path to the existing policy.</p> <p>The following request registers a new location and gives Lake Formation permission to use the service-linked role to access that location.</p> <p> <code>ResourceArn = arn:aws:s3:::my-bucket UseServiceLinkedRole = true</code> </p> <p>If <code>UseServiceLinkedRole</code> is not set to true, you must provide or set the <code>RoleArn</code>:</p> <p> <code>arn:aws:iam::12345:role/my-data-access-role</code> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/RegisterResource"
						}
					}
				},
				{
					"name": "Remove LF Tags From Resource",
					"value": "Remove LF Tags From Resource",
					"action": "Remove LF Tags From Resource",
					"description": "Removes an LF-tag from the resource. Only database, table, or tableWithColumns resource are allowed. To tag columns, use the column inclusion list in <code>tableWithColumns</code> to specify column input.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/RemoveLFTagsFromResource"
						}
					}
				},
				{
					"name": "Revoke Permissions",
					"value": "Revoke Permissions",
					"action": "Revoke Permissions",
					"description": "Revokes permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/RevokePermissions"
						}
					}
				},
				{
					"name": "Search Databases By LF Tags",
					"value": "Search Databases By LF Tags",
					"action": "Search Databases By LF Tags",
					"description": "This operation allows a search on <code>DATABASE</code> resources by <code>TagCondition</code>. This operation is used by admins who want to grant user permissions on certain <code>TagConditions</code>. Before making a grant, the admin can use <code>SearchDatabasesByTags</code> to find all resources where the given <code>TagConditions</code> are valid to verify whether the returned resources can be shared.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/SearchDatabasesByLFTags"
						}
					}
				},
				{
					"name": "Search Tables By LF Tags",
					"value": "Search Tables By LF Tags",
					"action": "Search Tables By LF Tags",
					"description": "This operation allows a search on <code>TABLE</code> resources by <code>LFTag</code>s. This will be used by admins who want to grant user permissions on certain LF-tags. Before making a grant, the admin can use <code>SearchTablesByLFTags</code> to find all resources where the given <code>LFTag</code>s are valid to verify whether the returned resources can be shared.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/SearchTablesByLFTags"
						}
					}
				},
				{
					"name": "Start Query Planning",
					"value": "Start Query Planning",
					"action": "Start Query Planning",
					"description": "<p>Submits a request to process a query statement.</p> <p>This operation generates work units that can be retrieved with the <code>GetWorkUnits</code> operation as soon as the query state is WORKUNITS_AVAILABLE or FINISHED.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/StartQueryPlanning"
						}
					}
				},
				{
					"name": "Start Transaction",
					"value": "Start Transaction",
					"action": "Start Transaction",
					"description": "Starts a new transaction and returns its transaction ID. Transaction IDs are opaque objects that you can use to identify a transaction.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/StartTransaction"
						}
					}
				},
				{
					"name": "Update Data Cells Filter",
					"value": "Update Data Cells Filter",
					"action": "Update Data Cells Filter",
					"description": "Updates a data cell filter.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/UpdateDataCellsFilter"
						}
					}
				},
				{
					"name": "Update LF Tag",
					"value": "Update LF Tag",
					"action": "Update LF Tag",
					"description": "Updates the list of possible values for the specified LF-tag key. If the LF-tag does not exist, the operation throws an EntityNotFoundException. The values in the delete key values will be deleted from list of possible values. If any value in the delete key values is attached to a resource, then API errors out with a 400 Exception - \"Update not allowed\". Untag the attribute before deleting the LF-tag key's value. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/UpdateLFTag"
						}
					}
				},
				{
					"name": "Update Resource",
					"value": "Update Resource",
					"action": "Update Resource",
					"description": "Updates the data access role used for vending access to the given (registered) resource in Lake Formation. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/UpdateResource"
						}
					}
				},
				{
					"name": "Update Table Objects",
					"value": "Update Table Objects",
					"action": "Update Table Objects",
					"description": "Updates the manifest of Amazon S3 objects that make up the specified governed table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/UpdateTableObjects"
						}
					}
				},
				{
					"name": "Update Table Storage Optimizer",
					"value": "Update Table Storage Optimizer",
					"action": "Update Table Storage Optimizer",
					"description": "Updates the configuration of the storage optimizers for a table.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/UpdateTableStorageOptimizer"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /AddLFTagsToResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add LF Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add LF Tags To Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource",
			"name": "Resource",
			"type": "json",
			"default": "{\n  \"Catalog\": {},\n  \"Database\": {},\n  \"Table\": {},\n  \"TableWithColumns\": {},\n  \"DataLocation\": {},\n  \"DataCellsFilter\": {},\n  \"LFTag\": {},\n  \"LFTagPolicy\": {}\n}",
			"description": "A structure for the resource.",
			"routing": {
				"send": {
					"property": "Resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add LF Tags To Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "LF Tags",
			"name": "LFTags",
			"type": "json",
			"default": "[\n  {\n    \"TagKey\": {},\n    \"TagValues\": {}\n  }\n]",
			"description": "The LF-tags to attach to the resource.",
			"routing": {
				"send": {
					"property": "LFTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add LF Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add LF Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /AssumeDecoratedRoleWithSAML",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assume Decorated Role With SAML"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "SAML Assertion",
			"name": "SAMLAssertion",
			"type": "string",
			"default": "",
			"description": "A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.",
			"routing": {
				"send": {
					"property": "SAMLAssertion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assume Decorated Role With SAML"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role Arn",
			"name": "RoleArn",
			"type": "string",
			"default": "",
			"description": "The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ",
			"routing": {
				"send": {
					"property": "RoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assume Decorated Role With SAML"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Principal Arn",
			"name": "PrincipalArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.",
			"routing": {
				"send": {
					"property": "PrincipalArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assume Decorated Role With SAML"
					]
				}
			}
		},
		{
			"displayName": "Duration Seconds",
			"name": "DurationSeconds",
			"type": "number",
			"default": 0,
			"description": "The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.",
			"routing": {
				"send": {
					"property": "DurationSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assume Decorated Role With SAML"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assume Decorated Role With SAML"
					]
				}
			}
		},
		{
			"displayName": "POST /BatchGrantPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Grant Permissions"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Grant Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entries",
			"name": "Entries",
			"type": "json",
			"default": "[\n  {\n    \"Principal\": {},\n    \"Resource\": {},\n    \"Permissions\": {},\n    \"PermissionsWithGrantOption\": {}\n  }\n]",
			"description": "A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.",
			"routing": {
				"send": {
					"property": "Entries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Grant Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Grant Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /BatchRevokePermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Revoke Permissions"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Revoke Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entries",
			"name": "Entries",
			"type": "json",
			"default": "[\n  {\n    \"Principal\": {},\n    \"Resource\": {},\n    \"Permissions\": {},\n    \"PermissionsWithGrantOption\": {}\n  }\n]",
			"description": "A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.",
			"routing": {
				"send": {
					"property": "Entries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Revoke Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Revoke Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /CancelTransaction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Transaction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction to cancel.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Transaction"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Transaction"
					]
				}
			}
		},
		{
			"displayName": "POST /CommitTransaction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Commit Transaction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction to commit.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Commit Transaction"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Commit Transaction"
					]
				}
			}
		},
		{
			"displayName": "POST /CreateDataCellsFilter",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Cells Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Data",
			"name": "TableData",
			"type": "json",
			"default": "{\n  \"DatabaseName\": {},\n  \"TableName\": {},\n  \"Name\": {},\n  \"RowFilter\": {},\n  \"ColumnNames\": {},\n  \"ColumnWildcard\": {},\n  \"VersionId\": {}\n}",
			"description": "A structure that describes certain columns on certain rows.",
			"routing": {
				"send": {
					"property": "TableData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "POST /CreateLFTag",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create LF Tag"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create LF Tag"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Key",
			"name": "TagKey",
			"type": "string",
			"default": "",
			"description": "The key-name for the LF-tag.",
			"routing": {
				"send": {
					"property": "TagKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create LF Tag"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Values",
			"name": "TagValues",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of possible values an attribute can take.",
			"routing": {
				"send": {
					"property": "TagValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create LF Tag"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create LF Tag"
					]
				}
			}
		},
		{
			"displayName": "POST /DeleteDataCellsFilter",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Table Catalog ID",
			"name": "TableCatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the catalog to which the table belongs.",
			"routing": {
				"send": {
					"property": "TableCatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "A database in the Glue Data Catalog.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "A table in the database.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name given by the user to the data filter cell.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "POST /DeleteLFTag",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete LF Tag"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete LF Tag"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Key",
			"name": "TagKey",
			"type": "string",
			"default": "",
			"description": "The key-name for the LF-tag to delete.",
			"routing": {
				"send": {
					"property": "TagKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete LF Tag"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete LF Tag"
					]
				}
			}
		},
		{
			"displayName": "POST /DeleteObjectsOnCancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Objects On Cancel"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The Glue data catalog that contains the governed table. Defaults to the current account ID.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Objects On Cancel"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The database that contains the governed table.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Objects On Cancel"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the governed table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Objects On Cancel"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "ID of the transaction that the writes occur in.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Objects On Cancel"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Objects",
			"name": "Objects",
			"type": "json",
			"default": "[\n  {\n    \"ETag\": {}\n  }\n]",
			"description": "A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.",
			"routing": {
				"send": {
					"property": "Objects",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Objects On Cancel"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Objects On Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /DeregisterResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource that you want to deregister.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /DescribeResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The resource ARN.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /DescribeTransaction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Transaction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction for which to return status.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Transaction"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Transaction"
					]
				}
			}
		},
		{
			"displayName": "POST /ExtendTransaction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extend Transaction"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction to extend.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extend Transaction"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extend Transaction"
					]
				}
			}
		},
		{
			"displayName": "POST /GetDataCellsFilter",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Cells Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Catalog ID",
			"name": "TableCatalogId",
			"type": "string",
			"default": "",
			"description": "The ID of the catalog to which the table belongs.",
			"routing": {
				"send": {
					"property": "TableCatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Cells Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "A database in the Glue Data Catalog.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Cells Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "A table in the database.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Cells Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name given by the user to the data filter cell.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "POST /GetDataLakeSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Lake Settings"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Lake Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Data Lake Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /GetEffectivePermissionsForPath",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Effective Permissions For Path"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Effective Permissions For Path"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Effective Permissions For Path"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Effective Permissions For Path"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource for which you want to get permissions.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Effective Permissions For Path"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is not the first call to retrieve this list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Effective Permissions For Path"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Effective Permissions For Path"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Effective Permissions For Path"
					]
				}
			}
		},
		{
			"displayName": "POST /GetLFTag",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get LF Tag"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get LF Tag"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Key",
			"name": "TagKey",
			"type": "string",
			"default": "",
			"description": "The key-name for the LF-tag.",
			"routing": {
				"send": {
					"property": "TagKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get LF Tag"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get LF Tag"
					]
				}
			}
		},
		{
			"displayName": "POST /GetQueryState",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Query State"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Query ID",
			"name": "QueryId",
			"type": "string",
			"default": "",
			"description": "The ID of the plan query operation.",
			"routing": {
				"send": {
					"property": "QueryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Query State"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Query State"
					]
				}
			}
		},
		{
			"displayName": "POST /GetQueryStatistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Query Statistics"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Query ID",
			"name": "QueryId",
			"type": "string",
			"default": "",
			"description": "The ID of the plan query operation.",
			"routing": {
				"send": {
					"property": "QueryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Query Statistics"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Query Statistics"
					]
				}
			}
		},
		{
			"displayName": "POST /GetResourceLFTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource LF Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource",
			"name": "Resource",
			"type": "json",
			"default": "{\n  \"Catalog\": {},\n  \"Database\": {},\n  \"Table\": {},\n  \"TableWithColumns\": {},\n  \"DataLocation\": {},\n  \"DataCellsFilter\": {},\n  \"LFTag\": {},\n  \"LFTagPolicy\": {}\n}",
			"description": "A structure for the resource.",
			"routing": {
				"send": {
					"property": "Resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Show Assigned LF Tags",
			"name": "ShowAssignedLFTags",
			"type": "boolean",
			"default": true,
			"description": "Indicates whether to show the assigned LF-tags.",
			"routing": {
				"send": {
					"property": "ShowAssignedLFTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource LF Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /GetTableObjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The catalog containing the governed table. Defaults to the caller’s account.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The database containing the governed table.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The governed table for which to retrieve objects.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Query As Of Time",
			"name": "QueryAsOfTime",
			"type": "string",
			"default": "",
			"description": "The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.",
			"routing": {
				"send": {
					"property": "QueryAsOfTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Partition Predicate",
			"name": "PartitionPredicate",
			"type": "string",
			"default": "",
			"description": "<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss\"), string and decimal.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "PartitionPredicate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "Specifies how many values to return in a page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token if this is not the first call to retrieve these objects.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Table Objects"
					]
				}
			}
		},
		{
			"displayName": "POST /GetTemporaryGluePartitionCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Partition Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Arn",
			"name": "TableArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the partitions' table.",
			"routing": {
				"send": {
					"property": "TableArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Partition Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partition",
			"name": "Partition",
			"type": "json",
			"default": "{\n  \"Values\": [\n    null\n  ]\n}",
			"description": "Contains a list of values defining partitions.",
			"routing": {
				"send": {
					"property": "Partition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Partition Credentials"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "Permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).",
			"routing": {
				"send": {
					"property": "Permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Partition Credentials"
					]
				}
			}
		},
		{
			"displayName": "Duration Seconds",
			"name": "DurationSeconds",
			"type": "number",
			"default": 0,
			"description": "The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.",
			"routing": {
				"send": {
					"property": "DurationSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Partition Credentials"
					]
				}
			}
		},
		{
			"displayName": "Audit Context",
			"name": "AuditContext",
			"type": "json",
			"default": "{}",
			"description": "A structure used to include auditing information on the privileged API. ",
			"routing": {
				"send": {
					"property": "AuditContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Partition Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Supported Permission Types",
			"name": "SupportedPermissionTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.",
			"routing": {
				"send": {
					"property": "SupportedPermissionTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Partition Credentials"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Partition Credentials"
					]
				}
			}
		},
		{
			"displayName": "POST /GetTemporaryGlueTableCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Table Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Arn",
			"name": "TableArn",
			"type": "string",
			"default": "",
			"description": "The ARN identifying a table in the Data Catalog for the temporary credentials request.",
			"routing": {
				"send": {
					"property": "TableArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Table Credentials"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "Permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).",
			"routing": {
				"send": {
					"property": "Permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Table Credentials"
					]
				}
			}
		},
		{
			"displayName": "Duration Seconds",
			"name": "DurationSeconds",
			"type": "number",
			"default": 0,
			"description": "The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.",
			"routing": {
				"send": {
					"property": "DurationSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Table Credentials"
					]
				}
			}
		},
		{
			"displayName": "Audit Context",
			"name": "AuditContext",
			"type": "json",
			"default": "{}",
			"description": "A structure used to include auditing information on the privileged API. ",
			"routing": {
				"send": {
					"property": "AuditContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Table Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Supported Permission Types",
			"name": "SupportedPermissionTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.",
			"routing": {
				"send": {
					"property": "SupportedPermissionTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Table Credentials"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Temporary Glue Table Credentials"
					]
				}
			}
		},
		{
			"displayName": "POST /GetWorkUnitResults",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Unit Results"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Query ID",
			"name": "QueryId",
			"type": "string",
			"default": "",
			"description": "The ID of the plan query operation for which to get results.",
			"routing": {
				"send": {
					"property": "QueryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Unit Results"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Work Unit ID",
			"name": "WorkUnitId",
			"type": "number",
			"default": 0,
			"description": "The work unit ID for which to get results. Value generated by enumerating <code>WorkUnitIdMin</code> to <code>WorkUnitIdMax</code> (inclusive) from the <code>WorkUnitRange</code> in the output of <code>GetWorkUnits</code>.",
			"routing": {
				"send": {
					"property": "WorkUnitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Unit Results"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Work Unit Token",
			"name": "WorkUnitToken",
			"type": "string",
			"default": "",
			"description": "A work token used to query the execution service. Token output from <code>GetWorkUnits</code>.",
			"routing": {
				"send": {
					"property": "WorkUnitToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Unit Results"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Unit Results"
					]
				}
			}
		},
		{
			"displayName": "POST /GetWorkUnits",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Units"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Units"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Units"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Units"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Units"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Query ID",
			"name": "QueryId",
			"type": "string",
			"default": "",
			"description": "The ID of the plan query operation.",
			"routing": {
				"send": {
					"property": "QueryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Units"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Work Units"
					]
				}
			}
		},
		{
			"displayName": "POST /GrantPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Grant Permissions"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Grant Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Principal",
			"name": "Principal",
			"type": "json",
			"default": "{}",
			"description": "The Lake Formation principal. Supported principals are IAM users or IAM roles.",
			"routing": {
				"send": {
					"property": "Principal",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Grant Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource",
			"name": "Resource",
			"type": "json",
			"default": "{\n  \"Catalog\": {},\n  \"Database\": {},\n  \"Table\": {},\n  \"TableWithColumns\": {},\n  \"DataLocation\": {},\n  \"DataCellsFilter\": {},\n  \"LFTag\": {},\n  \"LFTagPolicy\": {}\n}",
			"description": "A structure for the resource.",
			"routing": {
				"send": {
					"property": "Resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Grant Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Permissions",
			"name": "Permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ",
			"routing": {
				"send": {
					"property": "Permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Grant Permissions"
					]
				}
			}
		},
		{
			"displayName": "Permissions With Grant Option",
			"name": "PermissionsWithGrantOption",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.",
			"routing": {
				"send": {
					"property": "PermissionsWithGrantOption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Grant Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Grant Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /ListDataCellsFilter",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Table",
			"name": "Table",
			"type": "json",
			"default": "{\n  \"DatabaseName\": {},\n  \"Name\": {},\n  \"TableWildcard\": {}\n}",
			"description": "A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ",
			"routing": {
				"send": {
					"property": "Table",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum size of the response.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "POST /ListLFTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Resource Share Type",
			"name": "ResourceShareType",
			"type": "options",
			"default": "FOREIGN",
			"description": "If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.",
			"options": [
				{
					"name": "FOREIGN",
					"value": "FOREIGN"
				},
				{
					"name": "ALL",
					"value": "ALL"
				}
			],
			"routing": {
				"send": {
					"property": "ResourceShareType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is not the first call to retrieve this list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List LF Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /ListPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Permissions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Permissions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Permissions"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Permissions"
					]
				}
			}
		},
		{
			"displayName": "Principal",
			"name": "Principal",
			"type": "json",
			"default": "{}",
			"description": "The Lake Formation principal. Supported principals are IAM users or IAM roles.",
			"routing": {
				"send": {
					"property": "Principal",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Permissions"
					]
				}
			}
		},
		{
			"displayName": "Resource Type",
			"name": "ResourceType",
			"type": "options",
			"default": "CATALOG",
			"description": "Specifies a resource type to filter the permissions returned.",
			"options": [
				{
					"name": "CATALOG",
					"value": "CATALOG"
				},
				{
					"name": "DATABASE",
					"value": "DATABASE"
				},
				{
					"name": "TABLE",
					"value": "TABLE"
				},
				{
					"name": "DATA LOCATION",
					"value": "DATA_LOCATION"
				},
				{
					"name": "LF TAG",
					"value": "LF_TAG"
				},
				{
					"name": "LF TAG POLICY",
					"value": "LF_TAG_POLICY"
				},
				{
					"name": "LF TAG POLICY DATABASE",
					"value": "LF_TAG_POLICY_DATABASE"
				},
				{
					"name": "LF TAG POLICY TABLE",
					"value": "LF_TAG_POLICY_TABLE"
				}
			],
			"routing": {
				"send": {
					"property": "ResourceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Permissions"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "Resource",
			"type": "json",
			"default": "{\n  \"Catalog\": {},\n  \"Database\": {},\n  \"Table\": {},\n  \"TableWithColumns\": {},\n  \"DataLocation\": {},\n  \"DataCellsFilter\": {},\n  \"LFTag\": {},\n  \"LFTagPolicy\": {}\n}",
			"description": "A structure for the resource.",
			"routing": {
				"send": {
					"property": "Resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Permissions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is not the first call to retrieve this list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Permissions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Permissions"
					]
				}
			}
		},
		{
			"displayName": "Include Related",
			"name": "IncludeRelated",
			"type": "string",
			"default": "",
			"description": "Indicates that related permissions should be included in the results.",
			"routing": {
				"send": {
					"property": "IncludeRelated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /ListResources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "Filter Condition List",
			"name": "FilterConditionList",
			"type": "json",
			"default": "[\n  {\n    \"ComparisonOperator\": {},\n    \"StringValueList\": {}\n  }\n]",
			"description": "Any applicable row-level and/or column-level filtering conditions for the resources.",
			"routing": {
				"send": {
					"property": "FilterConditionList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of resource results.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is not the first call to retrieve these resources.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "POST /ListTableStorageOptimizers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Table Storage Optimizers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Table Storage Optimizers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Table Storage Optimizers"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The Catalog ID of the table.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Table Storage Optimizers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "Name of the database where the table is present.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Table Storage Optimizers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "Name of the table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Table Storage Optimizers"
					]
				}
			}
		},
		{
			"displayName": "Storage Optimizer Type",
			"name": "StorageOptimizerType",
			"type": "options",
			"default": "COMPACTION",
			"description": "The specific type of storage optimizers to list. The supported value is <code>compaction</code>.",
			"options": [
				{
					"name": "COMPACTION",
					"value": "COMPACTION"
				},
				{
					"name": "GARBAGE COLLECTION",
					"value": "GARBAGE_COLLECTION"
				},
				{
					"name": "ALL",
					"value": "ALL"
				}
			],
			"routing": {
				"send": {
					"property": "StorageOptimizerType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Table Storage Optimizers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The number of storage optimizers to return on each call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Table Storage Optimizers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is a continuation call.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Table Storage Optimizers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Table Storage Optimizers"
					]
				}
			}
		},
		{
			"displayName": "POST /ListTransactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transactions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transactions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transactions"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The catalog for which to list transactions. Defaults to the account ID of the caller.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transactions"
					]
				}
			}
		},
		{
			"displayName": "Status Filter",
			"name": "StatusFilter",
			"type": "options",
			"default": "ALL",
			"description": " A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.",
			"options": [
				{
					"name": "ALL",
					"value": "ALL"
				},
				{
					"name": "COMPLETED",
					"value": "COMPLETED"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "COMMITTED",
					"value": "COMMITTED"
				},
				{
					"name": "ABORTED",
					"value": "ABORTED"
				}
			],
			"routing": {
				"send": {
					"property": "StatusFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transactions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of transactions to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transactions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token if this is not the first call to retrieve transactions.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transactions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transactions"
					]
				}
			}
		},
		{
			"displayName": "POST /PutDataLakeSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Data Lake Settings"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Data Lake Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Lake Settings",
			"name": "DataLakeSettings",
			"type": "json",
			"default": "{\n  \"DataLakeAdmins\": [\n    {\n      \"DataLakePrincipalIdentifier\": {}\n    }\n  ],\n  \"CreateDatabaseDefaultPermissions\": {},\n  \"CreateTableDefaultPermissions\": {},\n  \"Parameters\": {},\n  \"TrustedResourceOwners\": {},\n  \"AllowExternalDataFiltering\": {},\n  \"ExternalDataFilteringAllowList\": {},\n  \"AuthorizedSessionTagValueList\": {}\n}",
			"description": "A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.",
			"routing": {
				"send": {
					"property": "DataLakeSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Data Lake Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Data Lake Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /RegisterResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource that you want to register.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Resource"
					]
				}
			}
		},
		{
			"displayName": "Use Service Linked Role",
			"name": "UseServiceLinkedRole",
			"type": "boolean",
			"default": true,
			"description": "<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html\">Using Service-Linked Roles for Lake Formation</a>.</p>",
			"routing": {
				"send": {
					"property": "UseServiceLinkedRole",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Resource"
					]
				}
			}
		},
		{
			"displayName": "Role Arn",
			"name": "RoleArn",
			"type": "string",
			"default": "",
			"description": "The identifier for the role that registers the resource.",
			"routing": {
				"send": {
					"property": "RoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Resource"
					]
				}
			}
		},
		{
			"displayName": "With Federation",
			"name": "WithFederation",
			"type": "boolean",
			"default": true,
			"description": "Whether or not the resource is a federated resource.",
			"routing": {
				"send": {
					"property": "WithFederation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /RemoveLFTagsFromResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove LF Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove LF Tags From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource",
			"name": "Resource",
			"type": "json",
			"default": "{\n  \"Catalog\": {},\n  \"Database\": {},\n  \"Table\": {},\n  \"TableWithColumns\": {},\n  \"DataLocation\": {},\n  \"DataCellsFilter\": {},\n  \"LFTag\": {},\n  \"LFTagPolicy\": {}\n}",
			"description": "A structure for the resource.",
			"routing": {
				"send": {
					"property": "Resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove LF Tags From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "LF Tags",
			"name": "LFTags",
			"type": "json",
			"default": "[\n  {\n    \"TagKey\": {},\n    \"TagValues\": {}\n  }\n]",
			"description": "The LF-tags to be removed from the resource.",
			"routing": {
				"send": {
					"property": "LFTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove LF Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove LF Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /RevokePermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Permissions"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Principal",
			"name": "Principal",
			"type": "json",
			"default": "{}",
			"description": "The Lake Formation principal. Supported principals are IAM users or IAM roles.",
			"routing": {
				"send": {
					"property": "Principal",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource",
			"name": "Resource",
			"type": "json",
			"default": "{\n  \"Catalog\": {},\n  \"Database\": {},\n  \"Table\": {},\n  \"TableWithColumns\": {},\n  \"DataLocation\": {},\n  \"DataCellsFilter\": {},\n  \"LFTag\": {},\n  \"LFTagPolicy\": {}\n}",
			"description": "A structure for the resource.",
			"routing": {
				"send": {
					"property": "Resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Permissions",
			"name": "Permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The permissions revoked to the principal on the resource. For information about permissions, see <a href=\"https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html\">Security and Access Control to Metadata and Data</a>.",
			"routing": {
				"send": {
					"property": "Permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Permissions"
					]
				}
			}
		},
		{
			"displayName": "Permissions With Grant Option",
			"name": "PermissionsWithGrantOption",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Indicates a list of permissions for which to revoke the grant option allowing the principal to pass permissions to other principals.",
			"routing": {
				"send": {
					"property": "PermissionsWithGrantOption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /SearchDatabasesByLFTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Databases By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Databases By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Databases By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is not the first call to retrieve this list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Databases By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Databases By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Databases By LF Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Expression",
			"name": "Expression",
			"type": "json",
			"default": "[\n  {\n    \"TagValues\": {}\n  }\n]",
			"description": "A list of conditions (<code>LFTag</code> structures) to search for in database resources.",
			"routing": {
				"send": {
					"property": "Expression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Databases By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Databases By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /SearchTablesByLFTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A continuation token, if this is not the first call to retrieve this list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables By LF Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Expression",
			"name": "Expression",
			"type": "json",
			"default": "[\n  {\n    \"TagValues\": {}\n  }\n]",
			"description": "A list of conditions (<code>LFTag</code> structures) to search for in table resources.",
			"routing": {
				"send": {
					"property": "Expression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Tables By LF Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /StartQueryPlanning",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Query Planning"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Query Planning Context",
			"name": "QueryPlanningContext",
			"type": "json",
			"default": "{\n  \"DatabaseName\": {},\n  \"QueryAsOfTime\": {},\n  \"QueryParameters\": {},\n  \"TransactionId\": {}\n}",
			"description": "A structure containing information about the query plan.",
			"routing": {
				"send": {
					"property": "QueryPlanningContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Query Planning"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Query String",
			"name": "QueryString",
			"type": "string",
			"default": "",
			"description": "A PartiQL query statement used as an input to the planner service.",
			"routing": {
				"send": {
					"property": "QueryString",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Query Planning"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Query Planning"
					]
				}
			}
		},
		{
			"displayName": "POST /StartTransaction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transaction"
					]
				}
			}
		},
		{
			"displayName": "Transaction Type",
			"name": "TransactionType",
			"type": "options",
			"default": "READ_AND_WRITE",
			"description": "Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ",
			"options": [
				{
					"name": "READ AND WRITE",
					"value": "READ_AND_WRITE"
				},
				{
					"name": "READ ONLY",
					"value": "READ_ONLY"
				}
			],
			"routing": {
				"send": {
					"property": "TransactionType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transaction"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transaction"
					]
				}
			}
		},
		{
			"displayName": "POST /UpdateDataCellsFilter",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Data Cells Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Data",
			"name": "TableData",
			"type": "json",
			"default": "{\n  \"DatabaseName\": {},\n  \"TableName\": {},\n  \"Name\": {},\n  \"RowFilter\": {},\n  \"ColumnNames\": {},\n  \"ColumnWildcard\": {},\n  \"VersionId\": {}\n}",
			"description": "A structure that describes certain columns on certain rows.",
			"routing": {
				"send": {
					"property": "TableData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Data Cells Filter"
					]
				}
			}
		},
		{
			"displayName": "POST /UpdateLFTag",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update LF Tag"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update LF Tag"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Key",
			"name": "TagKey",
			"type": "string",
			"default": "",
			"description": "The key-name for the LF-tag for which to add or delete values.",
			"routing": {
				"send": {
					"property": "TagKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update LF Tag"
					]
				}
			}
		},
		{
			"displayName": "Tag Values To Delete",
			"name": "TagValuesToDelete",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of LF-tag values to delete from the LF-tag.",
			"routing": {
				"send": {
					"property": "TagValuesToDelete",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update LF Tag"
					]
				}
			}
		},
		{
			"displayName": "Tag Values To Add",
			"name": "TagValuesToAdd",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of LF-tag values to add from the LF-tag.",
			"routing": {
				"send": {
					"property": "TagValuesToAdd",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update LF Tag"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update LF Tag"
					]
				}
			}
		},
		{
			"displayName": "POST /UpdateResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role Arn",
			"name": "RoleArn",
			"type": "string",
			"default": "",
			"description": "The new role to use for the given resource registered in Lake Formation.",
			"routing": {
				"send": {
					"property": "RoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The resource ARN.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "With Federation",
			"name": "WithFederation",
			"type": "boolean",
			"default": true,
			"description": "Whether or not the resource is a federated resource.",
			"routing": {
				"send": {
					"property": "WithFederation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /UpdateTableObjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The catalog containing the governed table to update. Defaults to the caller’s account ID.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Objects"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The database containing the governed table to update.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Objects"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The governed table to update.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "TransactionId",
			"type": "string",
			"default": "",
			"description": "The transaction at which to do the write.",
			"routing": {
				"send": {
					"property": "TransactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Objects"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Write Operations",
			"name": "WriteOperations",
			"type": "json",
			"default": "[\n  {\n    \"AddObject\": {\n      \"Uri\": {},\n      \"ETag\": {},\n      \"Size\": {},\n      \"PartitionValues\": {}\n    },\n    \"DeleteObject\": {}\n  }\n]",
			"description": "A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.",
			"routing": {
				"send": {
					"property": "WriteOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Objects"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Objects"
					]
				}
			}
		},
		{
			"displayName": "POST /UpdateTableStorageOptimizer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Storage Optimizer"
					]
				}
			}
		},
		{
			"displayName": "Catalog ID",
			"name": "CatalogId",
			"type": "string",
			"default": "",
			"description": "The Catalog ID of the table.",
			"routing": {
				"send": {
					"property": "CatalogId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Storage Optimizer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "Name of the database where the table is present.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Storage Optimizer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "Name of the table for which to enable the storage optimizer.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Storage Optimizer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Storage Optimizer Config",
			"name": "StorageOptimizerConfig",
			"type": "json",
			"default": "{}",
			"description": "Name of the table for which to enable the storage optimizer.",
			"routing": {
				"send": {
					"property": "StorageOptimizerConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Storage Optimizer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table Storage Optimizer"
					]
				}
			}
		},
];
