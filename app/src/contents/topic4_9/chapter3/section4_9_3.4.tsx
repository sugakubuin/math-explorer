import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LongExactSequenceOfPair() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">空間 <InlineMath math="X" /> を、部分空間 <InlineMath math="A" /> と、その残りの部分に分けて調べたいとき、「<InlineMath math="A" /> を無視したときの <InlineMath math="X" /> のホモロジー」を考えると便利です。これが相対ホモロジーで、<InlineMath math="A" />、<InlineMath math="X" />、相対ホモロジーの3つのホモロジー群は、前節の長完全系列で結ばれます。本節では、この対の長完全系列を導き、相対ホモロジーの基本的な性質を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相対ホモロジー群</h2>

            <p className="leading-relaxed">部分空間 <InlineMath math="A \subset X" /> に対し、<InlineMath math="A" /> の特異単体は、<InlineMath math="X" /> の特異単体でもあるので、<InlineMath math="C_n(A)" /> は <InlineMath math="C_n(X)" /> の部分群です。境界作用素も整合します。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (相対ホモロジー群)">
                <p>空間の対 <InlineMath math="(X, A)" />（<InlineMath math="A \subset X" />）に対し、商複体 <InlineMath math="C_n(X, A) = C_n(X) / C_n(A)" /> を、<b>相対チェイン群</b>という。<InlineMath math="C_n(X, A)" /> は、<InlineMath math="A" /> に含まれない特異単体を基底とする自由アーベル群で、境界作用素は、商に落ちる。そのホモロジー群を、<b>相対ホモロジー群（relative homology group）</b>といい、<InlineMath math="H_n(X, A)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (相対サイクル)">
                <p><InlineMath math="A = \emptyset" /> のとき、<InlineMath math="H_n(X, \emptyset) = H_n(X)" /> である。一般に、<InlineMath math="H_n(X, A)" /> の元は、<InlineMath math="X" /> のチェイン <InlineMath math="z" /> で、<InlineMath math="\partial z \in C_{n-1}(A)" /> を満たすもの（<b>相対サイクル</b>）の類である。たとえば、<InlineMath math="X = [0,1]" />、<InlineMath math="A = \{0, 1\}" /> のとき、恒等写像を特異1単体とみなした <InlineMath math="z = \mathrm{id}" /> は、<InlineMath math="\partial z = 1 - 0 \in C_0(A)" /> なので、相対サイクルである。</p>
            </ContentBox>

            <p className="leading-relaxed">短完全系列 <InlineMath math="0 \to C_*(A) \to C_*(X) \to C_*(X, A) \to 0" /> に、前節の定理を適用すると、次の完全系列が得られます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (対の長完全系列)">
                <p>空間の対 <InlineMath math="(X, A)" /> に対し、次の長完全系列が存在する。</p>
                <BlockMath math="\cdots \to H_n(A) \xrightarrow{i_*} H_n(X) \xrightarrow{j_*} H_n(X, A) \xrightarrow{\ \partial\ } H_{n-1}(A) \to \cdots" />
                <p>ここで <InlineMath math="i, j" /> は包含写像と商写像、<InlineMath math="\partial [z] = [\partial z]" /> である。<InlineMath math="A \ne \emptyset" /> のときは、すべての <InlineMath math="H" /> を <InlineMath math="\tilde{H}" /> に置き換えた系列も完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_n(A) \to C_n(X)" /> は単射で、商が <InlineMath math="C_n(X, A)" /> なので、チェイン複体の短完全系列が得られる。Theorem 3.3-2 から、長完全系列を得る。連結準同型は、相対サイクル <InlineMath math="z" />（持ち上げは <InlineMath math="z" /> 自身）に対し、<InlineMath math="\partial z \in C_{n-1}(A)" /> の類を与えるので、<InlineMath math="\partial [z] = [\partial z]" /> である。被約版は、<InlineMath math="A \ne \emptyset" /> のとき、拡大した複体 <InlineMath math="\cdots \to C_0(A) \to \mathbb{Z} \to 0" /> などを使って、同様の短完全系列が得られる（<InlineMath math="C_{-1}(A) = C_{-1}(X) = \mathbb{Z}" /> で、商は <InlineMath math="C_{-1}(X, A) = 0" />）ことから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">長完全系列を使った、基本的な例を挙げます。</p>

            <ContentBox type="example" title="Example 3.4-2 (長完全系列の使用例)">
                <p>(1) <InlineMath math="X" /> が可縮で <InlineMath math="A \ne \emptyset" /> ならば、被約ホモロジーの長完全系列で <InlineMath math="\tilde{H}_n(X) = 0" /> なので、<InlineMath math="\partial : H_n(X, A) \to \tilde{H}_{n-1}(A)" /> は同型である。</p>
                <p>(2) 特に、<InlineMath math="(D^n, S^{n-1})" /> では、<InlineMath math="H_k(D^n, S^{n-1}) \cong \tilde{H}_{k-1}(S^{n-1})" /> である。</p>
                <p>(3) <InlineMath math="([0,1], \{0, 1\})" /> では、<InlineMath math="H_1([0,1], \{0,1\}) \cong \tilde{H}_0(S^0) \cong \mathbb{Z}" /> で、生成元は、Example 3.4-1 の相対サイクル <InlineMath math="\mathrm{id}" /> の類である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相対ホモロジーの関手性とホモトピー不変性</h2>

            <p className="leading-relaxed">対の間の写像 <InlineMath math="f : (X, A) \to (Y, B)" /> とは、連続写像 <InlineMath math="f : X \to Y" /> で、<InlineMath math="f(A) \subset B" /> を満たすものです。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (対の写像と長完全系列)">
                <p>対の写像 <InlineMath math="f : (X, A) \to (Y, B)" /> は、準同型 <InlineMath math="f_* : H_n(X, A) \to H_n(Y, B)" /> を導き、対の長完全系列の間の可換図式を与える。特に、<InlineMath math="\partial f_* = (f|_A)_* \partial" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_\#" /> は <InlineMath math="C_n(A)" /> を <InlineMath math="C_n(B)" /> に写すので、商複体の鎖写像 <InlineMath math="C_*(X, A) \to C_*(Y, B)" /> を導き、チェイン複体の短完全系列の間の写像になる。Proposition 3.3-1 より、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ホモトピー不変性も、対の言葉で述べられます。ホモトピーが、各時刻で <InlineMath math="A" /> を <InlineMath math="B" /> に写すことを要請します。</p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (相対ホモロジーのホモトピー不変性)">
                <p>対の写像 <InlineMath math="f, g : (X, A) \to (Y, B)" /> が、ホモトピー <InlineMath math="F : X \times [0,1] \to Y" /> で、<InlineMath math="F(A \times [0,1]) \subset B" /> を満たすものによって結ばれるとき、<InlineMath math="f_* = g_* : H_n(X, A) \to H_n(Y, B)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.2-1 の柱体作用素 <InlineMath math="P" /> は、<InlineMath math="A" /> の特異単体を、<InlineMath math="F(A \times [0,1]) \subset B" /> により、<InlineMath math="B" /> のチェインに写す。したがって、<InlineMath math="P" /> は、商複体の間の鎖ホモトピー <InlineMath math="C_n(X, A) \to C_{n+1}(Y, B)" /> を導き、Proposition 3.2-1 から結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この性質と、五項補題（Proposition 3.3-2）を使うと、変形レトラクトについて、次の結果が得られます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-3 (変形レトラクトと相対ホモロジー)">
                <p><InlineMath math="A" /> が <InlineMath math="X" /> の変形レトラクトならば、すべての <InlineMath math="n" /> で <InlineMath math="H_n(X, A) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.2-3 (1) より、<InlineMath math="i_* : H_n(A) \to H_n(X)" /> は同型である。Theorem 3.4-1 の完全系列 <InlineMath math="H_n(A) \xrightarrow{i_*} H_n(X) \xrightarrow{j_*} H_n(X, A) \xrightarrow{\partial} H_{n-1}(A) \xrightarrow{i_*} H_{n-1}(X)" /> で、<InlineMath math="i_*" /> が全射なので <InlineMath math="j_* = 0" />、<InlineMath math="i_*" /> が単射なので <InlineMath math="\partial = 0" /> である。したがって、<InlineMath math="H_n(X, A)" /> の元は、<InlineMath math="\ker \partial = \mathrm{im}\, j_* = 0" /> に入り、<InlineMath math="H_n(X, A) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1点との対と被約ホモロジー</h2>

            <p className="leading-relaxed">1点 <InlineMath math="x_0" /> との対の相対ホモロジーは、被約ホモロジーと一致します。この事実により、被約ホモロジーの計算を、相対ホモロジーの計算に置き換えられます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-4 (1点との対)">
                <p>点 <InlineMath math="x_0 \in X" /> に対し、すべての <InlineMath math="n" /> で、次の同型が成り立つ。</p>
                <BlockMath math="H_n(X, \{x_0\}) \cong \tilde{H}_n(X)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>被約版の完全系列（Theorem 3.4-1）で、<InlineMath math="\tilde{H}_*(\{x_0\}) = 0" /> なので、<InlineMath math="\tilde{H}_n(X) \cong \tilde{H}_n(X, \{x_0\})" /> である。<InlineMath math="C_{-1}(X, \{x_0\}) = 0" /> なので、被約相対ホモロジーは、通常の相対ホモロジーと一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例を見ておきます。</p>

            <ContentBox type="example" title="Example 3.4-3 (1点との対の例)">
                <p>円周 <InlineMath math="S^1" /> では、<InlineMath math="H_n(S^1, \{x_0\}) \cong \tilde{H}_n(S^1)" /> で、<InlineMath math="n = 1" /> のとき、<InlineMath math="\mathbb{Z}" /> である。相対サイクルは、始点と終点が <InlineMath math="x_0" /> である1つの閉じた道で、<InlineMath math="S^1" /> を一周する道が生成元になる。</p>
            </ContentBox>

            <p className="leading-relaxed">相対ホモロジーの直観的な意味を、補足します。</p>

            <ContentBox type="remark" title="相対ホモロジーの直観">
                <p>相対ホモロジー <InlineMath math="H_n(X, A)" /> は、「<InlineMath math="A" /> の中は見ない」で数える <InlineMath math="n" /> 次元の穴と考えられます。境界が <InlineMath math="A" /> の中にあるチェインを、サイクルとして許し、その代わりに、<InlineMath math="A" /> を境界にもつチェインを、境界として扱うからです。たとえば、<InlineMath math="(D^n, S^{n-1})" /> のホモロジーは、<InlineMath math="D^n" /> の境界 <InlineMath math="S^{n-1}" /> をつぶして得られる球面 <InlineMath math="D^n / S^{n-1} = S^n" /> のホモロジーに等しいと期待されます。この期待は、§3.5 の切除定理の系として、一般の「良い」対に対して正しいことが示されます。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>相対ホモロジーは、商複体 <InlineMath math="C_*(X)/C_*(A)" /> のホモロジーである（Definition 3.4-1）。</li>
                    <li>対の長完全系列が成り立つ（Theorem 3.4-1）。</li>
                    <li>対の写像は、長完全系列の可換図式を導き、ホモトピー不変性をもつ（Proposition 3.4-1, Proposition 3.4-2）。</li>
                    <li>変形レトラクトとの対の相対ホモロジーは、0である（Proposition 3.4-3）。</li>
                    <li>1点との対の相対ホモロジーは、被約ホモロジーである（Proposition 3.4-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
