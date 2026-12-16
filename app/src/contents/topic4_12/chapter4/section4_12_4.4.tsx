import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LocalProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">局所化は便利ですが、局所化して調べた結果を元の環に戻せなければ意味がありません。幸い、局所化は完全系列を保ちます。</p>

            <p className="leading-relaxed">そのため、多くの性質は素イデアルや極大イデアルごとに調べられます。この節では、この局所大域原理を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所化の完全性</h2>

            <ContentBox type="theorem" title="Theorem 4.4-1 (局所化の完全性)">
                <p><InlineMath math="M' \to M \to M''" /> が <InlineMath math="A" /> 加群の完全列ならば、次の列も完全である。</p>
                <BlockMath math="S^{-1}M' \to S^{-1}M \to S^{-1}M''" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>写像を <InlineMath math="f" />、<InlineMath math="g" /> とする。<InlineMath math="g f = 0" /> なので合成は <InlineMath math="0" /> である。<InlineMath math="S^{-1}g(m/s) = 0" /> なら <InlineMath math="u g(m) = 0" />（<InlineMath math="u \in S" />）なので、<InlineMath math="u m = f(m')" /> となる。このとき <InlineMath math="m/s = S^{-1}f (m'/(u s))" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完全系列が保たれるので、部分加群と商加群は局所化と交換します。単射や全射という性質も失われません。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (部分加群と商)">
                <p><InlineMath math="f : M \to N" /> に対して、<InlineMath math="\ker (S^{-1}f) = S^{-1} \ker f" />、<InlineMath math="\mathrm{Im} (S^{-1}f) = S^{-1} \mathrm{Im} f" /> である。特に <InlineMath math="f" /> が単射、全射なら <InlineMath math="S^{-1}f" /> もそうで、<InlineMath math="S^{-1}(M/N) \cong S^{-1}M/S^{-1}N" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \to \ker f \to M \to N" /> と <InlineMath math="M \to \mathrm{Im} f \to 0" />、<InlineMath math="0 \to N \to M \to M/N \to 0" /> の局所化が完全であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完全性の使い方を、局所化と剰余の順序を入れ替える例で確認します。</p>

            <ContentBox type="example" title="Example 4.4-1 (局所化と剰余)">
                <p><InlineMath math="0 \to \mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}/12 \to 0" />（第 1 の写像は 12 倍）を <InlineMath math="(2)" /> で局所化すると、<InlineMath math="12 = 4 \cdot 3" /> で <InlineMath math="3" /> が単元になるので、<InlineMath math="(\mathbb{Z}/12)_{(2)} \cong \mathbb{Z}_{(2)}/4 \cong \mathbb{Z}/4" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所大域原理</h2>

            <p className="leading-relaxed">次の定理は、加群が <InlineMath math="0" /> であることを、極大イデアルごとに確かめられることを示します。<InlineMath math="0" /> でない元があれば、それを消す元の全体を含む極大イデアルで局所化しても、生き残るからです。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (局所大域原理)">
                <p><InlineMath math="M" /> を <InlineMath math="A" /> 加群とする。次の 3 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="M = 0" /> である。</p>
                <p className="mt-2">(2) すべての素イデアル <InlineMath math="\mathfrak{p}" /> で <InlineMath math="M_{\mathfrak{p}} = 0" /> である。</p>
                <p className="mt-2">(3) すべての極大イデアル <InlineMath math="\mathfrak{m}" /> で <InlineMath math="M_{\mathfrak{m}} = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)、(2) から (3) は明らかである。(3) で <InlineMath math="x \in M" /> が <InlineMath math="0" /> でないとする。<InlineMath math="\mathrm{Ann}(x) \neq A" /> なので、それを含む極大イデアル <InlineMath math="\mathfrak{m}" /> がある。<InlineMath math="M_{\mathfrak{m}}" /> で <InlineMath math="x/1 = 0" /> なら、<InlineMath math="u x = 0" /> となる <InlineMath math="u \notin \mathfrak{m}" /> があり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">加群が <InlineMath math="0" /> かどうかが局所的に判定できるので、写像の単射性や全射性、イデアルの包含も、局所的に判定できます。</p>

            <ContentBox type="corollary" title="Corollary 4.4-2 (写像とイデアルの局所性)">
                <p><InlineMath math="f : M \to N" /> が単射（全射）であることと、すべての極大イデアル <InlineMath math="\mathfrak{m}" /> で <InlineMath math="f_{\mathfrak{m}}" /> が単射（全射）であることは同値である。また、部分加群 <InlineMath math="L_1" />、<InlineMath math="L_2" /> が、すべての <InlineMath math="\mathfrak{m}" /> で <InlineMath math="(L_1)_{\mathfrak{m}} = (L_2)_{\mathfrak{m}}" /> なら一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単射性は <InlineMath math="\ker f" />、全射性は <InlineMath math="\mathrm{Coker} f" /> に Theorem 4.4-2 と Corollary 4.4-1 を使う。一致は <InlineMath math="(L_1 + L_2)/L_1" /> と <InlineMath math="(L_1 + L_2)/L_2" /> に使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整閉性も局所的な性質です。整閉包と局所化の操作が交換することが、その理由です。幾何学では、正規性が点ごとに調べられることを意味します。</p>

            <ContentBox type="theorem" title="Theorem 4.4-3 (整閉性の局所性)">
                <p>整域 <InlineMath math="A" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="A" /> は整閉である。</p>
                <p className="mt-2">(2) すべての極大イデアル <InlineMath math="\mathfrak{m}" /> で <InlineMath math="A_{\mathfrak{m}}" /> は整閉である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)：商体の元 <InlineMath math="x" /> が <InlineMath math="A_{\mathfrak{m}}" /> 上整なら、係数の分母の積 <InlineMath math="t \notin \mathfrak{m}" /> を使って <InlineMath math="t x" /> が <InlineMath math="A" /> 上整になる。よって <InlineMath math="t x \in A" /> で、<InlineMath math="x \in A_{\mathfrak{m}}" /> である。</p>
                <p className="mt-2">(2) から (1)：<InlineMath math="x" /> が <InlineMath math="A" /> 上整なら各 <InlineMath math="A_{\mathfrak{m}}" /> に入る。<InlineMath math="\{ a \in A \mid a x \in A \}" /> はどの極大イデアルにも含まれないので、<InlineMath math="1" /> を含む。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ネーター性については、各点で調べるだけでは足りず、追加の条件が必要です。後で次元が無限大の例を作るときに使う判定法を与えます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-4 (ネーター性の局所判定)">
                <p>次の 2 条件を満たす環 <InlineMath math="A" /> はネーター環である。</p>
                <p className="mt-2">(1) すべての極大イデアル <InlineMath math="\mathfrak{m}" /> で <InlineMath math="A_{\mathfrak{m}}" /> がネーター環である。</p>
                <p className="mt-2">(2) <InlineMath math="0" /> でない元は、有限個の極大イデアルにしか含まれない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I \neq 0" /> をイデアル、<InlineMath math="a \in I" /> を <InlineMath math="0" /> でない元とし、<InlineMath math="a" /> を含む極大イデアルを <InlineMath math="\mathfrak{m}_1, \ldots, \mathfrak{m}_r" /> とする。<InlineMath math="I A_{\mathfrak{m}_i}" /> は有限生成なので、<InlineMath math="I" /> の有限個の元が <InlineMath math="I A_{\mathfrak{m}_i}" /> を生成する。これらと <InlineMath math="a" /> で生成されるイデアル <InlineMath math="J \subset I" /> を考える。<InlineMath math="\mathfrak{m}_i" /> では <InlineMath math="J_{\mathfrak{m}_i} = I_{\mathfrak{m}_i}" /> で、他の <InlineMath math="\mathfrak{m}" /> では <InlineMath math="a" /> が単元なので <InlineMath math="J_{\mathfrak{m}} = I_{\mathfrak{m}}" /> である。よって <InlineMath math="J = I" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">条件 (1) だけでは、ネーター環になりません。各点の近くは単純でも、点が無限個あると全体は複雑になりえます。</p>

            <ContentBox type="example" title="Example 4.4-2 (局所的にネーターな非ネーター環)">
                <p><InlineMath math="\displaystyle A = \prod_{n=1}^{\infty} \mathbb{F}_2" /> の元は <InlineMath math="x^2 = x" /> を満たす。素イデアル <InlineMath math="\mathfrak{p}" /> と <InlineMath math="x \in \mathfrak{p}" /> に対して <InlineMath math="(1 - x) x = 0" /> で <InlineMath math="1 - x \notin \mathfrak{p}" /> なので <InlineMath math="A_{\mathfrak{p}} \cong \mathbb{F}_2" /> である。一方、<InlineMath math="A" /> はネーター環でない。</p>
            </ContentBox>

            <p className="leading-relaxed">局所大域原理は、代数幾何学の「局所的に調べる」という考え方の代数版です。局所的でない性質もあることを注意します。</p>

            <ContentBox type="remark" title="局所的な性質と大域的な性質">
                <p>被約性、整閉性、加群が <InlineMath math="0" /> であることは局所的な性質です。一方、自由であることやネーター性は、条件なしには局所的でありません。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、局所化、局所環、局所大域原理を整えました。次の章では、局所環の中で最も単純な付値環と、そこから生まれるデデキント環を調べます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>局所化は完全である。</li>
                    <li>加群が <InlineMath math="0" /> か、写像が単射や全射かは、極大イデアルごとに判定できる。</li>
                    <li>整域の整閉性は局所的な性質である。</li>
                    <li>各局所化がネーターで、各非零元が有限個の極大イデアルにしか入らなければ、ネーター環である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
