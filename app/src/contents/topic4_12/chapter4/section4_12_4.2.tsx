import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IdealCorrespondence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">局所化すると、分母に許した元は可逆になるので、その元を含むイデアルは環全体になります。では、残るイデアルはどれで、どう対応するでしょうか。</p>

            <p className="leading-relaxed">素イデアルについては第2章で調べました。ここではイデアル全体と、準素分解の対応を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">イデアルの拡大と引き戻し</h2>

            <p className="leading-relaxed"><InlineMath math="A" /> のイデアル <InlineMath math="I" /> に対し、<InlineMath math="S^{-1}I = \{ a/s \mid a \in I, s \in S \}" /> は <InlineMath math="S^{-1}A" /> のイデアルです。分数環のイデアルは、すべてこの形で得られます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (イデアルの対応)">
                <p>(1) <InlineMath math="S^{-1}A" /> の任意のイデアル <InlineMath math="J" /> は、<InlineMath math="J = S^{-1}(J \cap A)" /> と書ける。</p>
                <p className="mt-2">(2) <InlineMath math="S^{-1}I = S^{-1}A" /> と <InlineMath math="I \cap S \neq \emptyset" /> は同値である。</p>
                <p className="mt-2">(3) <InlineMath math="S^{-1}I" /> の <InlineMath math="A" /> への引き戻しは、ある <InlineMath math="s \in S" /> で <InlineMath math="s a \in I" /> となる <InlineMath math="a" /> の全体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="a/s \in J" /> なら <InlineMath math="a/1 = (s/1) (a/s) \in J" /> なので <InlineMath math="a \in J \cap A" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="1 = a/s" />（<InlineMath math="a \in I" />）なら <InlineMath math="u (s - a) = 0" /> より <InlineMath math="u s \in I \cap S" /> である。逆は明らかである。</p>
                <p className="mt-2">(3) <InlineMath math="a/1 = b/t" />（<InlineMath math="b \in I" />）なら <InlineMath math="u (t a - b) = 0" /> より <InlineMath math="u t a \in I" /> である。逆は <InlineMath math="a/1 = (s a)/s" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">素イデアルについては、引き戻しと拡大が互いに逆の対応になりました（Lemma 2.3-1）。特に素イデアル <InlineMath math="\mathfrak{p}" /> の外の元を分母に許すと、<InlineMath math="\mathfrak{p}" /> に含まれる素イデアルだけが残り、局所環になります。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (素イデアルでの局所化)">
                <p><InlineMath math="\mathfrak{p}" /> を <InlineMath math="A" /> の素イデアルとする。<InlineMath math="A_{\mathfrak{p}}" /> の素イデアルは、<InlineMath math="\mathfrak{p}" /> に含まれる <InlineMath math="A" /> の素イデアルに対応する。<InlineMath math="A_{\mathfrak{p}}" /> は局所環で、剰余体は <InlineMath math="A/\mathfrak{p}" /> の商体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>素イデアルの対応は Lemma 2.3-1 で <InlineMath math="S = A \setminus \mathfrak{p}" /> とした場合である。最大のものが <InlineMath math="\mathfrak{p} A_{\mathfrak{p}}" /> なので局所環である。剰余体は、<InlineMath math="A/\mathfrak{p}" /> の <InlineMath math="0" /> でない元をすべて可逆にした環で、商体に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この対応により、素イデアルに関する問題を局所環の上で調べられます。整数環の場合に、何が残るかを確かめます。</p>

            <ContentBox type="example" title="Example 4.2-1 (整数環の局所化)">
                <p><InlineMath math="\mathbb{Z}_{(p)} = \{ a/b \mid p \nmid b \}" /> の素イデアルは <InlineMath math="(0)" /> と <InlineMath math="p \mathbb{Z}_{(p)}" /> だけである。<InlineMath math="0" /> でないイデアルは <InlineMath math="p^n \mathbb{Z}_{(p)}" /> の形である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">演算との両立</h2>

            <p className="leading-relaxed">局所化は、和、積、共通部分などのイデアルの演算と両立します。そのため、計算の順序を自由に入れ替えられます。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (演算と局所化)">
                <p><InlineMath math="I" />、<InlineMath math="J" /> を <InlineMath math="A" /> のイデアルとすると、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="S^{-1}(I \cap J) = S^{-1}I \cap S^{-1}J" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\sqrt{S^{-1}I} = S^{-1} \sqrt{I}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="S^{-1}(A/I) \cong S^{-1}A/S^{-1}I" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\subset" /> は明らかである。<InlineMath math="a/s = b/t" />（<InlineMath math="a \in I" />、<InlineMath math="b \in J" />）なら <InlineMath math="u (t a - s b) = 0" /> で、<InlineMath math="u t a = u s b" /> は <InlineMath math="I \cap J" /> に入り、<InlineMath math="a/s = (u t a)/(u t s)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="(a/s)^n \in S^{-1}I" /> は、<InlineMath math="u a^n \in I" /> となる <InlineMath math="u \in S" /> があることと同値で、これは <InlineMath math="u a \in \sqrt{I}" /> と同値である。</p>
                <p className="mt-2">(3) <InlineMath math="a/s \mapsto (a + I)/s" /> は全射で、核は <InlineMath math="S^{-1}I" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">準素分解も局所化できます。分母に許した元と交わる成分は消え、残りの成分はそのまま分解を作ります。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (準素分解の局所化)">
                <p><InlineMath math="\displaystyle I = \bigcap \mathfrak{q}_i" /> を最短準素分解、<InlineMath math="\mathfrak{p}_i = \sqrt{\mathfrak{q}_i}" /> とする。このとき <InlineMath math="\displaystyle S^{-1}I = \bigcap S^{-1}\mathfrak{q}_i" /> で、<InlineMath math="\mathfrak{p}_i \cap S \neq \emptyset" /> の成分は全体になり、残りは <InlineMath math="S^{-1} \mathfrak{p}_i" /> 準素である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>共通部分は Proposition 4.2-1 による。<InlineMath math="\mathfrak{p}_i \cap S \neq \emptyset" /> なら <InlineMath math="\mathfrak{q}_i" /> も <InlineMath math="S" /> と交わるので、Theorem 4.2-1 (2) により全体になる。交わらなければ、<InlineMath math="s a \in \mathfrak{q}_i" />（<InlineMath math="s \in S" />）から <InlineMath math="a \in \mathfrak{q}_i" /> なので引き戻しは <InlineMath math="\mathfrak{q}_i" /> で、根基は <InlineMath math="S^{-1} \mathfrak{p}_i" /> である。<InlineMath math="(a/s)(b/t) \in S^{-1}\mathfrak{q}_i" /> なら <InlineMath math="a b \in \mathfrak{q}_i" /> なので、準素の条件も移る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特に、極小な素イデアルで局所化すると、対応する成分だけが残ります。これが、孤立成分が一意に定まる理由を説明しています。</p>

            <ContentBox type="example" title="Example 4.2-2 (孤立成分の取り出し)">
                <p><InlineMath math="I = (x^2, x y) = (x) \cap (x^2, y)" /> を <InlineMath math="\mathfrak{p} = (x)" /> で局所化すると、<InlineMath math="y" /> が単元になるので <InlineMath math="I_{\mathfrak{p}} = (x)_{\mathfrak{p}}" /> である。引き戻すと孤立成分 <InlineMath math="(x)" /> が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">局所化は、分解の情報を保ちながら不要な部分を消します。第3章の記号冪との関係を補足します。</p>

            <ContentBox type="remark" title="記号冪との関係">
                <p>素イデアル <InlineMath math="\mathfrak{p}" /> の記号冪 <InlineMath math="\mathfrak{p}^{(n)}" /> は、<InlineMath math="\mathfrak{p}^n A_{\mathfrak{p}}" /> の引き戻しです。第3章の定義と、Theorem 4.2-1 (3) を比べればわかります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、局所化とイデアルの対応を調べました。次の節では、極大イデアルが 1 つだけになった環、すなわち局所環を調べます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="S^{-1}A" /> のイデアルは、すべて <InlineMath math="A" /> のイデアルの拡大である。</li>
                    <li><InlineMath math="A_{\mathfrak{p}}" /> は局所環で、素イデアルは <InlineMath math="\mathfrak{p}" /> に含まれる素イデアルに対応する。</li>
                    <li>局所化は、共通部分、根基、剰余、準素分解と両立する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
