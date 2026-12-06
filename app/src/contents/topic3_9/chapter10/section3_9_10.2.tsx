import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SubmodulesAndQuotients() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                群論や環論と同じように、加群にも部分構造、準同型、商構造があり、準同型定理が成り立ちます。この節ではこれらを定義し、巡回加群が環の剰余で表せることを示します。<InlineMath math="R" /> は環とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分加群と準同型</h2>

            <p className="leading-relaxed">
                部分加群は、和とスカラー倍で閉じた部分集合です。生成系の考え方もベクトル空間と同様に定めます。
            </p>

            <ContentBox type="definition" title="Definition 10.2-1 (部分加群・生成・巡回加群・有限生成加群)">
                <p><InlineMath math="M" /> を <InlineMath math="R" />-加群とする。</p>
                <p className="mt-2">(1) <InlineMath math="M" /> の加法部分群 <InlineMath math="N" /> で、<InlineMath math="r \in R" />、<InlineMath math="n \in N" /> なら <InlineMath math="rn \in N" /> となるものを<b>部分加群</b>（submodule）という。</p>
                <p className="mt-2">(2) 部分集合 <InlineMath math="S \subset M" /> に対し、有限和 <InlineMath math="\displaystyle \sum_i r_i s_i" />（<InlineMath math="r_i \in R" />、<InlineMath math="s_i \in S" />）全体は <InlineMath math="S" /> を含む最小の部分加群であり、<InlineMath math="S" /> が<b>生成する部分加群</b>という。<InlineMath math="S = \{m_1, \ldots, m_k\}" /> のとき <InlineMath math="Rm_1 + \cdots + Rm_k" /> と書く。</p>
                <p className="mt-2">(3) 1 個の元で生成される加群 <InlineMath math="M = Rm" /> を<b>巡回加群</b>（cyclic module）、有限個の元で生成される加群を<b>有限生成加群</b>（finitely generated module）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.2-1 (部分加群の例)">
                <p>(1) <InlineMath math="R" /> を <InlineMath math="R" />-加群とみると、その部分加群は左イデアルにほかならない。可換環なら部分加群はイデアルであり、巡回部分加群 <InlineMath math="Ra" /> は主イデアル <InlineMath math="(a)" /> である。</p>
                <p className="mt-2">(2) 線形変換 <InlineMath math="T" /> から定まる <InlineMath math="k[x]" />-加群 <InlineMath math="V_T" /> について、部分空間 <InlineMath math="W" /> が部分加群であることは、<InlineMath math="x \cdot w = T(w) \in W" />（<InlineMath math="w \in W" />）、すなわち <InlineMath math="W" /> が <InlineMath math="T" />-不変であることと同値である（このとき <InlineMath math="f(T)(W) \subset W" /> が従う）。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Z}/6\mathbb{Z} = \mathbb{Z}\bar{1}" /> は巡回加群であり、<InlineMath math="\mathbb{Z}^n" /> は標準基底で生成される有限生成 <InlineMath math="\mathbb{Z}" />-加群である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                加群の準同型は、和とスカラー倍を保つ写像です。ベクトル空間では線形写像に当たります。
            </p>

            <ContentBox type="definition" title="Definition 10.2-2 (加群の準同型・核・像)">
                <p><InlineMath math="R" />-加群 <InlineMath math="M, N" /> の間の写像 <InlineMath math="f : M \to N" /> が、任意の <InlineMath math="m, m' \in M" />、<InlineMath math="r \in R" /> について</p>
                <BlockMath math="f(m + m') = f(m) + f(m'), \quad f(rm) = rf(m)" />
                <p>を満たすとき、<InlineMath math="f" /> を <InlineMath math="R" />-加群の<b>準同型</b>（<InlineMath math="R" />-線形写像）という。全単射な準同型を<b>同型</b>といい、同型があるとき <InlineMath math="M \cong N" /> と書く。<InlineMath math="\ker f = \{m \mid f(m) = 0\}" /> を<b>核</b>、<InlineMath math="\mathrm{Im}\, f = f(M)" /> を<b>像</b>という。準同型全体を <InlineMath math="\mathrm{Hom}_R(M, N)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 10.2-2 (<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> から <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> への準同型)</span>}>
                <p><InlineMath math="f : \mathbb{Z}/6\mathbb{Z} \to \mathbb{Z}/4\mathbb{Z}" /> を <InlineMath math="\mathbb{Z}" />-加群の準同型とし、<InlineMath math="a = f(\bar{1})" /> とおく。<InlineMath math="f(\bar{n}) = f(n \cdot \bar{1}) = na" /> なので、<InlineMath math="f" /> は <InlineMath math="a" /> で決まる。<InlineMath math="\bar{6} = \bar{0}" /> なので <InlineMath math="6a = f(\bar{0}) = 0" /> が必要で、<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> で <InlineMath math="6a = 2a" /> なので <InlineMath math="a \in \{\bar{0}, \bar{2}\}" /> である。逆に <InlineMath math="6a = 0" /> なら、<InlineMath math="\bar{n} = \bar{n'}" /> のとき <InlineMath math="na - n'a = ((n - n')/6) \cdot 6a = 0" /> なので <InlineMath math="f(\bar{n}) = na" /> は well-defined な準同型である。よって準同型はちょうど 2 個で、零写像と <InlineMath math="\bar{n} \mapsto \overline{2n}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                核と像は部分加群になります。
            </p>

            <ContentBox type="proposition" title="Proposition 10.2-1 (核と像)">
                <p>準同型 <InlineMath math="f : M \to N" /> について、<InlineMath math="\ker f" /> は <InlineMath math="M" /> の、<InlineMath math="\mathrm{Im}\, f" /> は <InlineMath math="N" /> の部分加群である。また <InlineMath math="f" /> が単射であることは <InlineMath math="\ker f = 0" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> は加法群の準同型なので、<InlineMath math="\ker f" /> と <InlineMath math="\mathrm{Im}\, f" /> は加法部分群であり、単射性の判定も群の場合と同じである。<InlineMath math="m \in \ker f" /> なら <InlineMath math="f(rm) = rf(m) = r0 = 0" />（Proposition 10.1-1）なので <InlineMath math="rm \in \ker f" /> である。<InlineMath math="f(m) \in \mathrm{Im}\, f" /> なら <InlineMath math="rf(m) = f(rm) \in \mathrm{Im}\, f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商加群と準同型定理</h2>

            <p className="leading-relaxed">
                部分加群で割った剰余群には、スカラー倍が自然に定まります。
            </p>

            <ContentBox type="proposition" title="Proposition 10.2-2 (商加群)">
                <p><InlineMath math="N" /> を <InlineMath math="R" />-加群 <InlineMath math="M" /> の部分加群とする。加法群の剰余群 <InlineMath math="M/N" /> に <InlineMath math="r(m + N) = rm + N" /> と定めると、これは well-defined で、<InlineMath math="M/N" /> は <InlineMath math="R" />-加群になる。これを<b>商加群</b>（quotient module）という。自然な射影 <InlineMath math="\pi : M \to M/N" /> は全射準同型で、<InlineMath math="\ker \pi = N" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m + N = m' + N" /> なら <InlineMath math="m - m' \in N" /> なので、<InlineMath math="rm - rm' = r(m - m') \in N" />、すなわち <InlineMath math="rm + N = rm' + N" /> である。公理 (1)〜(4) は代表元で計算すると <InlineMath math="M" /> の公理から従う。<InlineMath math="\pi" /> が準同型であることはスカラー倍の定義そのもので、<InlineMath math="\ker\pi = N" /> は剰余群の性質である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                商加群を用いると、準同型定理が群や環の場合と同じ形で成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 10.2-1 (準同型定理)">
                <p><InlineMath math="R" />-加群の準同型 <InlineMath math="f : M \to N" /> について、<InlineMath math="\bar{f}(m + \ker f) = f(m)" /> は well-defined で、<InlineMath math="R" />-加群の同型</p>
                <BlockMath math="\bar{f} : M/\ker f \xrightarrow{\ \sim\ } \mathrm{Im}\, f" />
                <p>を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>加法群についての第一同型定理（2-8 群論I）より、<InlineMath math="\bar{f}" /> は well-defined な加法群の同型である。スカラー倍については</p>
                <BlockMath math="\bar{f}(r(m + \ker f)) = \bar{f}(rm + \ker f) = f(rm) = rf(m)" />
                <p>なので、<InlineMath math="\bar{f}" /> は <InlineMath math="R" />-加群の同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                商加群を具体的に求めるには、全射準同型を作ってその核を調べます。
            </p>

            <ContentBox type="example" title={<span>Example 10.2-3 (<InlineMath math="\mathbb{Z}^2" /> の商加群)</span>}>
                <p><InlineMath math="N = \mathbb{Z}(2, 0) + \mathbb{Z}(0, 3) = \{(2a, 3b) \mid a, b \in \mathbb{Z}\}" /> とし、</p>
                <BlockMath math="f : \mathbb{Z}^2 \to \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}, \quad (a, b) \mapsto (\bar{a}, \bar{b})" />
                <p>を考える。<InlineMath math="f" /> は全射準同型で、<InlineMath math="f(a, b) = 0" /> は <InlineMath math="2 \mid a" /> かつ <InlineMath math="3 \mid b" /> と同値なので <InlineMath math="\ker f = N" /> である。準同型定理より</p>
                <BlockMath math="\mathbb{Z}^2/N \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" />
                <p>である。中国剰余定理より、これはさらに <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> と同型である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                巡回加群は、環をその左イデアルで割ったものとして表せます。そのために、元を <InlineMath math="0" /> にするスカラー全体を考えます。
            </p>

            <ContentBox type="proposition" title="Proposition 10.2-3 (巡回加群の構造)">
                <p><InlineMath math="R" />-加群 <InlineMath math="M" /> の元 <InlineMath math="m" /> について、<InlineMath math="\mathrm{Ann}(m) = \{r \in R \mid rm = 0\}" /> は <InlineMath math="R" /> の左イデアルであり（<b>零化イデアル</b>、annihilator）、</p>
                <BlockMath math="R/\mathrm{Ann}(m) \cong Rm" />
                <p>である。特に巡回加群は <InlineMath math="R/I" />（<InlineMath math="I" /> は左イデアル）の形の加群と同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi : R \to M" />、<InlineMath math="r \mapsto rm" /> は <InlineMath math="\varphi(sr) = (sr)m = s(rm) = s\varphi(r)" /> を満たすので、<InlineMath math="R" />-加群の準同型である。その像は <InlineMath math="Rm" />、核は <InlineMath math="\mathrm{Ann}(m)" /> なので、Proposition 10.2-1 より <InlineMath math="\mathrm{Ann}(m)" /> は <InlineMath math="R" /> の部分加群、すなわち左イデアルであり、準同型定理より <InlineMath math="R/\mathrm{Ann}(m) \cong Rm" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                零化イデアルを具体的に計算してみます。
            </p>

            <ContentBox type="example" title={<span>Example 10.2-4 (<InlineMath math="\bar{2} \in \mathbb{Z}/6\mathbb{Z}" /> の零化イデアル)</span>}>
                <p><InlineMath math="n \cdot \bar{2} = \overline{2n} = \bar{0}" /> は <InlineMath math="6 \mid 2n" />、すなわち <InlineMath math="3 \mid n" /> と同値なので、<InlineMath math="\mathrm{Ann}(\bar{2}) = 3\mathbb{Z}" /> である。Proposition 10.2-3 より</p>
                <BlockMath math="\mathbb{Z}\bar{2} = \{\bar{0}, \bar{2}, \bar{4}\} \cong \mathbb{Z}/3\mathbb{Z}" />
                <p>であり、確かに <InlineMath math="\mathbb{Z}\bar{2}" /> は 3 個の元からなる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                群や環で学んだ他の同型定理も、加群に対して同じ形で成り立ちます。
            </p>

            <ContentBox type="remark" title="第二・第三同型定理と対応定理">
                <p><InlineMath math="R" />-加群 <InlineMath math="M" /> の部分加群 <InlineMath math="N, L" /> について、<InlineMath math="(N + L)/L \cong N/(N \cap L)" />（第二同型定理）、<InlineMath math="L \subset N" /> なら <InlineMath math="(M/L)/(N/L) \cong M/N" />（第三同型定理）が成り立ちます。また、<InlineMath math="M/L" /> の部分加群と、<InlineMath math="L" /> を含む <InlineMath math="M" /> の部分加群は、<InlineMath math="N \mapsto N/L" /> で 1 対 1 に対応します（対応定理）。いずれも、加法群についての定理の写像がスカラー倍を保つことを確かめれば証明できます。加群は可換群なので、正規性の条件を気にする必要はありません。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§10.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>和とスカラー倍で閉じた部分集合を部分加群といい、1 個の元で生成される加群を巡回加群、有限個で生成される加群を有限生成加群という。</li>
                    <li>和とスカラー倍を保つ写像を準同型といい、核と像は部分加群である。</li>
                    <li>部分加群による商加群が定まり、準同型定理 <InlineMath math="M/\ker f \cong \mathrm{Im}\, f" /> が成り立つ。</li>
                    <li>巡回加群 <InlineMath math="Rm" /> は <InlineMath math="R/\mathrm{Ann}(m)" /> と同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
