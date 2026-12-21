import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HilbertBasisRevisited() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">環論では、ヒルベルトの基底定理を、多項式環がネーター環であることの形で学びました。多項式環のイデアルは、必ず有限個の元で生成されます。しかし、その証明は帰納法を使った存在証明で、生成元を実際に求める方法は与えませんでした。</p>

            <p className="leading-relaxed">この節では、イデアルの元の先頭項が生成する単項式イデアルを導入し、ディクソンの補題と割り算アルゴリズムを使って、ヒルベルトの基底定理を証明し直します。この証明は、有限個の生成元を、先頭項の言葉で特徴づける点に特色があります。この特徴づけを持つ生成系が、次章で定義するグレブナー基底です。この節でも、単項式順序を 1 つ固定します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">先頭項イデアル</h2>

            <p className="leading-relaxed">イデアル <InlineMath math="I" /> の元には、さまざまな多項式が含まれます。これらの先頭項をすべて集めて生成したイデアルが、先頭項イデアルです。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (先頭項イデアル)">
                <p>イデアル <InlineMath math="I \subset K[x_1, \ldots, x_n]" /> に対して、</p>
                <BlockMath math="\langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(f) : f \in I \setminus \{0\} \rangle" />
                <p>を、<InlineMath math="I" /> の<b>先頭項イデアル（leading term ideal）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (生成元の先頭項だけでは足りない例)">
                <p><InlineMath math="f_1 = x^3 - 2xy" />、<InlineMath math="f_2 = x^2 y - 2y^2 + x" /> として、<InlineMath math="I = \langle f_1, f_2 \rangle" /> とし、全次数辞書式順序 <InlineMath math="x > y" /> を使う。<InlineMath math="\mathrm{LT}(f_1) = x^3" />、<InlineMath math="\mathrm{LT}(f_2) = x^2 y" /> である。ところが、</p>
                <BlockMath math="y f_1 - x f_2 = -x^2" />
                <p>は <InlineMath math="I" /> の元で、先頭項は <InlineMath math="-x^2" /> である。したがって <InlineMath math="x^2 \in \langle \mathrm{LT}(I) \rangle" /> だが、<InlineMath math="x^2" /> は <InlineMath math="x^3" /> でも <InlineMath math="x^2 y" /> でも割り切れないので、<InlineMath math="\langle \mathrm{LT}(f_1), \mathrm{LT}(f_2) \rangle" /> には属さない。つまり、<InlineMath math="\langle \mathrm{LT}(I) \rangle" /> は、生成元の先頭項が生成するイデアルより真に大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">先頭項イデアルは、先頭項（単項式の定数倍）が生成するので、単項式イデアルです。ディクソンの補題を使うと、それを有限個の元の先頭項で生成できることが分かります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (先頭項イデアルの有限生成)">
                <p><InlineMath math="I" /> を 0 でないイデアルとする。<InlineMath math="\langle \mathrm{LT}(I) \rangle" /> は単項式イデアルであり、有限個の <InlineMath math="g_1, \ldots, g_t \in I" /> によって</p>
                <BlockMath math="\langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(g_1), \ldots, \mathrm{LT}(g_t) \rangle" />
                <p>と書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\langle \mathrm{LT}(I) \rangle" /> は、<InlineMath math="f \in I" /> の先頭項 <InlineMath math="\mathrm{LT}(f)" /> が生成するイデアルで、<InlineMath math="\mathrm{LT}(f)" /> は <InlineMath math="\mathrm{LC}(f)" /> と単項式 <InlineMath math="\mathrm{LM}(f)" /> の積である。<InlineMath math="\mathrm{LC}(f)" /> は体の 0 でない元で単元なので、<InlineMath math="\langle \mathrm{LT}(I) \rangle = \langle \mathrm{LM}(f) : f \in I \setminus \{0\} \rangle" /> であり、単項式イデアルである。ディクソンの補題（Theorem 1.3-1）により、生成する単項式の集合の有限部分集合 <InlineMath math="\mathrm{LM}(g_1), \ldots, \mathrm{LM}(g_t)" />（<InlineMath math="g_i \in I" />）で、このイデアルが生成される。<InlineMath math="\mathrm{LT}(g_i)" /> は <InlineMath math="\mathrm{LM}(g_i)" /> の単元倍なので、<InlineMath math="\langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(g_1), \ldots, \mathrm{LT}(g_t) \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒルベルトの基底定理</h2>

            <p className="leading-relaxed">こうして選んだ <InlineMath math="g_1, \ldots, g_t" /> が、イデアル <InlineMath math="I" /> 自身を生成することを示します。これがヒルベルトの基底定理の、構成的な証明です。割り算アルゴリズムで、任意の <InlineMath math="f \in I" /> を <InlineMath math="g_1, \ldots, g_t" /> で割ると、余りが 0 になることを示します。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ヒルベルトの基底定理)">
                <p><InlineMath math="I \subset K[x_1, \ldots, x_n]" /> を任意のイデアルとする。Proposition 1.4-1 の <InlineMath math="g_1, \ldots, g_t" /> は <InlineMath math="I" /> を生成する。したがって、<InlineMath math="I" /> は有限個の元で生成される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I = \{0\}" /> のときは明らかなので、<InlineMath math="I \ne \{0\}" /> とする。<InlineMath math="g_i \in I" /> なので、<InlineMath math="\langle g_1, \ldots, g_t \rangle \subset I" /> である。逆に、<InlineMath math="f \in I" /> を取り、<InlineMath math="(g_1, \ldots, g_t)" /> で割る（Theorem 1.2-1）。</p>
                <BlockMath math="f = q_1 g_1 + \cdots + q_t g_t + r" />
                <p>と書けて、<InlineMath math="r" /> はどの <InlineMath math="\mathrm{LT}(g_i)" /> でも割り切れない項だけからなる。<InlineMath math="r = f - \sum q_i g_i \in I" /> である。もし <InlineMath math="r \ne 0" /> なら、<InlineMath math="\mathrm{LT}(r) \in \langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(g_1), \ldots, \mathrm{LT}(g_t) \rangle" /> で、Lemma 1.3-1 により、<InlineMath math="\mathrm{LT}(r)" /> はある <InlineMath math="\mathrm{LT}(g_i)" /> で割り切れる。これは <InlineMath math="r" /> が簡約されていることに反する。よって <InlineMath math="r = 0" /> で、<InlineMath math="f = \sum q_i g_i \in \langle g_1, \ldots, g_t \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一変数の場合は、この定理は、単項イデアル整域の事実に帰着します。確かめてみましょう。</p>

            <ContentBox type="example" title="Example 1.4-2 (一変数の場合)">
                <p>一変数で <InlineMath math="I = \langle x^3 - x,\ x^2 - 1 \rangle" /> とする。<InlineMath math="x^3 - x = x(x^2 - 1)" /> なので、<InlineMath math="I = \langle x^2 - 1 \rangle" /> である。先頭項イデアルは <InlineMath math="\langle \mathrm{LT}(I) \rangle = \langle x^2 \rangle" /> で、<InlineMath math="g_1 = x^2 - 1" /> 1 個で <InlineMath math="I" /> を生成する。生成元 <InlineMath math="x^3 - x" /> の先頭項 <InlineMath math="x^3" /> は、<InlineMath math="x^2" /> の倍数なので、先頭項イデアルには寄与しない。</p>
            </ContentBox>

            <p className="leading-relaxed">先頭項を使う証明は、イデアルの昇鎖が止まることも示します。先頭項イデアルの昇鎖が止まる段階で、イデアル自身の昇鎖も止まることを確かめます。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (イデアルの昇鎖条件)">
                <p><InlineMath math="K[x_1, \ldots, x_n]" /> のイデアルの昇鎖 <InlineMath math="I_1 \subset I_2 \subset \cdots" /> は、ある <InlineMath math="N" /> で止まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>先頭項イデアルの昇鎖 <InlineMath math="\langle \mathrm{LT}(I_1) \rangle \subset \langle \mathrm{LT}(I_2) \rangle \subset \cdots" /> は、Proposition 1.3-2 により、ある <InlineMath math="N" /> で止まる。<InlineMath math="k > N" /> で <InlineMath math="I_N \subsetneq I_k" /> と仮定する。<InlineMath math="I_k \setminus I_N" /> の元のうち、先頭単項式が最小のもの <InlineMath math="f" /> を取る（整列性）。<InlineMath math="\mathrm{LT}(f) \in \langle \mathrm{LT}(I_k) \rangle = \langle \mathrm{LT}(I_N) \rangle" /> なので、Lemma 1.3-1 によって、ある <InlineMath math="g \in I_N" /> で <InlineMath math="\mathrm{LT}(g)" /> が <InlineMath math="\mathrm{LT}(f)" /> を割り切る。単項式 <InlineMath math="m" /> と定数 <InlineMath math="c" /> で <InlineMath math="\mathrm{LT}(f) = c\, m\, \mathrm{LT}(g)" /> と書くと、<InlineMath math="f - c\, m\, g" /> は <InlineMath math="I_k \setminus I_N" /> の元で、先頭項が打ち消されて先頭単項式が <InlineMath math="f" /> より真に小さい。これは <InlineMath math="f" /> の選び方に反する。よって <InlineMath math="I_k = I_N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明は、帰納法による証明と違って、生成元を実際に取り出す手続きを含んでいます。この違いを、次の備考でまとめます。</p>

            <ContentBox type="remark" title="Remark (環論での証明との違い)">
                <p>3-9 環論 の Theorem 9.3-1 では、ヒルベルトの基底定理を、ネーター環 <InlineMath math="R" /> から <InlineMath math="R[x]" /> への帰納法で示しました。その証明は、あらゆるネーター環に通用するという利点を持ちますが、具体的なイデアルの生成元を計算する手段は与えません。ここでの証明は、係数が体であることを使い、単項式順序と割り算アルゴリズムを通して、生成元が満たすべき条件を明示します。先頭項イデアルを生成する元の組が持つ性質が、次章で、グレブナー基底として定式化されます。</p>
            </ContentBox>

            <p className="leading-relaxed">第 2 章では、先頭項イデアルを生成するようなイデアルの基底を、グレブナー基底として定義し、これを計算するアルゴリズムを学びます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>先頭項イデアル <InlineMath math="\langle \mathrm{LT}(I) \rangle" /> は単項式イデアルで、生成元の先頭項が生成するイデアルより真に大きいことがある。</li>
                    <li>ディクソンの補題により、<InlineMath math="\langle \mathrm{LT}(I) \rangle" /> は、<InlineMath math="I" /> の有限個の元 <InlineMath math="g_1, \ldots, g_t" /> の先頭項で生成される。</li>
                    <li>このとき <InlineMath math="g_1, \ldots, g_t" /> は <InlineMath math="I" /> を生成する（ヒルベルトの基底定理）。</li>
                    <li>イデアルの昇鎖は、先頭項イデアルの昇鎖を使って止まることが示される。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
