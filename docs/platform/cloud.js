import {esc,button,field,form,empty} from './ui.js';

export function cloudMessages({users=[],records=[]}={}){
 return `<section class="panel"><h2>云端消息</h2><p class="muted">消息发送到已连接的自有后端账户。刷新后显示最新记录。</p>${button('刷新云端消息','cloud-messages')}${form('cloud-message',field('收件人','recipientId','',{type:'select',required:true,values:[['','请选择收件人'],...users.map(u=>[u.id,u.name])]})+field('消息内容','body','',{type:'textarea',required:true,max:5000}),'发送到云端')}${records.map(m=>`<article class="list-row"><strong>${esc(m.senderName)}</strong><p class="preserve">${esc(m.body)}</p><small>${esc(m.createdAt)}</small></article>`).join('')||empty('暂无云端消息','消息投递成功后将在此显示。')}</section>`;
}
