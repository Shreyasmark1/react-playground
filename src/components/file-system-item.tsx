import { ChevronRightIcon, FileIcon, FilePlus2Icon, FileX2Icon, FolderClosedIcon, FolderOpenIcon, FolderPlusIcon, FolderXIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from './ui/context-menu';

type Node = {
    name: string;
    nodes?: Node[];
};

export function FilesystemItem({ node }: { node: Node }) {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <li key={node.name}>
            <ContextMenu>
                <ContextMenuTrigger>
                    <span className="flex items-center gap-1.5 py-1">
                        {node.nodes && node.nodes.length > 0 && (
                            <button onClick={() => setIsOpen(!isOpen)} className="p-1 -m-1">
                                <motion.span
                                    animate={{ rotate: isOpen ? 90 : 0 }}
                                    transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                                    className="flex"
                                >
                                    <ChevronRightIcon className="size-4 text-gray-500 hover:cursor-pointer" />
                                </motion.span>
                            </button>
                        )}

                        {node.nodes ? (
                            <>
                                {
                                    isOpen ? (
                                        <FolderOpenIcon
                                            className={`size-6 text-sky-500 ${node.nodes.length === 0 ? 'ml-[22px]' : ''
                                                }`}
                                        />
                                    ) : (
                                        <FolderClosedIcon
                                            className={`size-6 text-sky-500 ${node.nodes.length === 0 ? 'ml-[22px]' : ''
                                                }`}
                                        />
                                    )
                                }
                            </>
                        ) : (
                            <FileIcon className="ml-[22px] size-6 text-white-900" />
                        )}
                        {node.name}
                    </span>
                </ContextMenuTrigger>
                <ContextMenuContent>
                    {
                        node.nodes && (
                            <>
                                <ContextMenuItem>
                                    <FilePlus2Icon /> New File
                                </ContextMenuItem>
                                <ContextMenuItem>
                                    <FolderPlusIcon /> New Folder
                                </ContextMenuItem>
                            </>
                        )
                    }
                    {
                        node.nodes ? (
                            <ContextMenuItem variant="destructive" >
                                <FolderXIcon />  Delete Folder
                            </ContextMenuItem>
                        ) : (
                            <ContextMenuItem variant="destructive">
                                <FileX2Icon /> Delete File
                            </ContextMenuItem>
                        )
                    }
                </ContextMenuContent>
            </ContextMenu>
            <AnimatePresence>
                {isOpen && (
                    <motion.ul
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                        className="pl-6 overflow-hidden flex flex-col justify-end"
                    >
                        {node.nodes?.map((node) => <FilesystemItem node={node} key={node.name} />)}
                    </motion.ul>
                )}
            </AnimatePresence>
        </li>
    );
}
