import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_1 } from '../figures/Figures';

export default function BuchbergerAlgorithm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ブッフベルガーの判定法は、生成系がグレブナー基底であるかどうかを判定します。判定が失敗した場合、つまり、ある <InlineMath math="S" /> 多項式を割った余りが 0 でなかった場合には、その余りが、現在の基底の先頭項では捉えられない、新しい先頭項を持っています。そこで、その余りを基底に加えれば、先頭項イデアルが真に大きくなります。この操作を繰り返すと、やがて判定に合格するはずです。</p>

            <p className="leading-relaxed">この節では、この考えをそのままアルゴリズムにしたブッフベルガーのアルゴリズムを定義し、有限回で停止することと、正しいグレブナー基底を出力することを示します。停止性の根拠は、先頭項イデアルの昇鎖が止まること（Proposition 1.3-2）です。最後に、不要な元を除く方法と、単項式順序による計算の難しさの違いを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アルゴリズムと正当性</h2>

            <p className="leading-relaxed">アルゴリズムは、基底の元の組 <InlineMath math="(i, j)" /> のうち、まだ調べていないものを保持する集合 <InlineMath math="B" /> を使って進みます。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (ブッフベルガーのアルゴリズム)">
                <p>0 でない多項式の有限集合 <InlineMath math="F = \{f_1, \ldots, f_s\}" /> に対して、次の手順で <InlineMath math="G = (g_1, \ldots, g_t)" /> を求める手続きを、<b>ブッフベルガーのアルゴリズム（Buchberger's algorithm）</b>という。</p>
                <p>(1) 最初に <InlineMath math="G = (f_1, \ldots, f_s)" /> とし、<InlineMath math="B" /> を <InlineMath math="1 \le i < j \le s" /> の組 <InlineMath math="(i, j)" /> の全体とする。</p>
                <p className="mt-2">(2) <InlineMath math="B" /> が空でない間、<InlineMath math="B" /> から組 <InlineMath math="(i, j)" /> を 1 つ取り除き、<InlineMath math="S(g_i, g_j)" /> を <InlineMath math="G" /> で割った余り <InlineMath math="r" /> を求める。</p>
                <p className="mt-2">(3) <InlineMath math="r \ne 0" /> なら、<InlineMath math="r" /> を <InlineMath math="G" /> の新しい元 <InlineMath math="g_{t+1}" /> として加え、組 <InlineMath math="(i, t+1)" />（<InlineMath math="i \le t" />）をすべて <InlineMath math="B" /> に加える。</p>
                <p className="mt-2">(4) <InlineMath math="B" /> が空になったら <InlineMath math="G" /> を出力する。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>ブッフベルガーのアルゴリズムの流れ。余りが 0 でなければ基底に加え、新しい組を調べる組の集合に加える。</>}>
                <Fig2_3_1 />
            </Figure>

            <p className="leading-relaxed">Example 2.2-1 の多項式から出発して、全次数辞書式順序での実行を追ってみましょう。余りが 0 でない <InlineMath math="S" /> 多項式が出るたびに、基底が 1 つずつ増えます。</p>

            <ContentBox type="example" title="Example 2.3-1 (ブッフベルガーのアルゴリズムの実行)">
                <p><InlineMath math="F = \{f_1, f_2\} = \{x^3 - 2xy,\ x^2 y - 2y^2 + x\}" /> から、全次数辞書式順序 <InlineMath math="x > y" /> で始める。</p>
                <p className="mt-2">(1) 組 <InlineMath math="(1, 2)" />：<InlineMath math="S(f_1, f_2) = -x^2" /> は、<InlineMath math="x^3" /> でも <InlineMath math="x^2 y" /> でも割り切れず、余りは <InlineMath math="-x^2" /> である。<InlineMath math="f_3 = -x^2" /> を加える。</p>
                <p className="mt-2">(2) 組 <InlineMath math="(1, 3)" />：<InlineMath math="S(f_1, f_3) = f_1 + x f_3 = -2xy" /> は割り切れず、<InlineMath math="f_4 = -2xy" /> を加える。</p>
                <p className="mt-2">(3) 組 <InlineMath math="(2, 3)" />：<InlineMath math="S(f_2, f_3) = f_2 + y f_3 = -2y^2 + x" /> も割り切れず、<InlineMath math="f_5 = -2y^2 + x" /> を加える。</p>
                <p className="mt-2">(4) 残りの組 <InlineMath math="(1,4), (2,4), (3,4), (1,5), (2,5), (3,5), (4,5)" /> では、<InlineMath math="S" /> 多項式を割ると、すべて余りが 0 になる。たとえば <InlineMath math="S(f_1, f_4) = y f_1 + (x^2/2) f_4 = -2xy^2 = y f_4" /> である。出力は <InlineMath math="G = \{f_1, f_2, f_3, f_4, f_5\}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">アルゴリズムが有限回で止まる理由は、余りを加えるたびに、先頭項イデアルが真に大きくなることです。単項式イデアルの昇鎖は、止まるしかありません。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (ブッフベルガーのアルゴリズムの正当性)">
                <p>ブッフベルガーのアルゴリズムは有限回で停止し、出力 <InlineMath math="G" /> は <InlineMath math="\langle F \rangle" /> のグレブナー基底である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(生成系であること) <InlineMath math="G" /> は <InlineMath math="F" /> から出発して、加える元はすべて <InlineMath math="\langle F \rangle" /> の元（<InlineMath math="S" /> 多項式を <InlineMath math="G" /> で割った余り）なので、いつでも <InlineMath math="F \subset G \subset \langle F \rangle" /> で、<InlineMath math="\langle G \rangle = \langle F \rangle" /> である。</p>
                <p className="mt-2">(停止性) 余り <InlineMath math="r \ne 0" /> を現在の <InlineMath math="G" /> に加えるとき、<InlineMath math="r" /> は <InlineMath math="G" /> に関して簡約されているので、<InlineMath math="\mathrm{LT}(r)" /> は、現在の <InlineMath math="G" /> のどの先頭項でも割り切れず、Lemma 1.3-1 により <InlineMath math="\mathrm{LT}(r) \notin \langle \mathrm{LT}(G) \rangle" /> である。したがって、<InlineMath math="r" /> を加えるたびに、<InlineMath math="\langle \mathrm{LT}(G) \rangle" /> が真に大きくなる。単項式イデアルの昇鎖は有限回で止まる（Proposition 1.3-2）ので、元が加えられるのは有限回である。各回で <InlineMath math="B" /> に加わる組は有限個で、(2) のたびに <InlineMath math="B" /> の組が 1 つ減るので、<InlineMath math="B" /> はやがて空になる。</p>
                <p className="mt-2">(正しさ) 停止したとき、最終の <InlineMath math="G" /> の任意の 2 元 <InlineMath math="g_i, g_j" /> の組は、いずれかの時点で調べられている（後から加えた元との組は、加えたときに <InlineMath math="B" /> に入れられる）。そのとき余りは 0 で、<InlineMath math="S(g_i, g_j) = \sum a_l g_l" /> と、そのときの <InlineMath math="G" /> の元で書け、割り算アルゴリズムにより <InlineMath math="\mathrm{LM}(a_l g_l) \le \mathrm{LM}(S(g_i, g_j))" /> で、これは最小公倍単項式より小さい。これは最終の <InlineMath math="G" /> に関する標準表示でもあるので、Theorem 2.2-1 の (c) により、<InlineMath math="G" /> はグレブナー基底である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不要な元の除去</h2>

            <p className="leading-relaxed">ブッフベルガーのアルゴリズムが出力するグレブナー基底は、不要な元を含むことがあります。先頭項が、他の元の先頭項で割り切れる元は、先頭項イデアルに何も貢献していません。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (不要な元の除去)">
                <p><InlineMath math="G" /> が <InlineMath math="I" /> のグレブナー基底で、<InlineMath math="g \in G" /> の先頭項が <InlineMath math="\langle \mathrm{LT}(G \setminus \{g\}) \rangle" /> に属するならば、<InlineMath math="G \setminus \{g\}" /> も <InlineMath math="I" /> のグレブナー基底である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>仮定により <InlineMath math="\langle \mathrm{LT}(G \setminus \{g\}) \rangle = \langle \mathrm{LT}(G) \rangle = \langle \mathrm{LT}(I) \rangle" /> である。また <InlineMath math="G \setminus \{g\} \subset I" /> なので、グレブナー基底の定義を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 2.3-1 の出力に、この命題を適用すると、5 個の元が 3 個に減ります。</p>

            <ContentBox type="example" title="Example 2.3-2 (出力の整理)">
                <p>Example 2.3-1 の出力で、<InlineMath math="\mathrm{LT}(f_1) = x^3" /> と <InlineMath math="\mathrm{LT}(f_2) = x^2 y" /> は、どちらも <InlineMath math="\mathrm{LT}(f_3) = -x^2" /> で割り切れるので、<InlineMath math="f_1" /> と <InlineMath math="f_2" /> を除ける。残りの <InlineMath math="-x^2,\ -2xy,\ -2y^2 + x" /> を、先頭係数が 1 になるように定数倍すると、</p>
                <BlockMath math="G = \{x^2,\ xy,\ y^2 - x/2\}" />
                <p>となる。これは Example 2.2-3 で確かめたグレブナー基底である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順序と計算量</h2>

            <p className="leading-relaxed">グレブナー基底は、単項式順序によって、大きく変わります。同じイデアルでも、順序を取り替えると、基底の元の個数も次数も、桁違いに変わることがあります。</p>

            <ContentBox type="example" title="Example 2.3-3 (順序による基底の違い)">
                <p>3 変数の多項式 <InlineMath math="f_1 = x^2 + y + z - 1" />、<InlineMath math="f_2 = x + y^2 + z - 1" />、<InlineMath math="f_3 = x + y + z^2 - 1" /> が生成するイデアルを考える。</p>
                <p className="mt-2">全次数逆辞書式順序 <InlineMath math="x > y > z" /> では、先頭単項式が <InlineMath math="x^2, y^2, z^2" /> で互いに素なので、Proposition 2.2-1 により、<InlineMath math="\{f_1, f_2, f_3\}" /> がそのままグレブナー基底である。</p>
                <p className="mt-2">辞書式順序 <InlineMath math="x > y > z" /> では、同じイデアルのグレブナー基底は 4 個の元からなり、その全次数は 2、2、4、6 である（Example 3.1-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">この違いは、辞書式順序が、変数を 1 つずつ消去する構造を持つ一方で、全次数を優先する順序は、次数の増大を抑えることに対応しています。最後に、アルゴリズムの計算量についての注意をまとめます。</p>

            <ContentBox type="remark" title="Remark (最悪の計算量と実用上の工夫)">
                <p>ブッフベルガーのアルゴリズムの最悪の計算量は、変数の個数に関して、二重指数的になることが知られています（メイヤーとマイヤーの結果）。この難しさは、グレブナー基底に含まれる元の次数が、生成元の次数に対して、二重指数的に大きくなりうることに由来します。実際の計算では、前の節の判定法による、不要な組の除去、全次数逆辞書式順序での計算と辞書式順序への変換、多項式の係数の増大を抑える工夫など、多くの改良が使われます。F4 や F5 といった、行列計算を使った現代的なアルゴリズムも、同じ考え方に基づいています。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、グレブナー基底を、さらに標準的な形に整えて、イデアルの同値判定に使います。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ブッフベルガーのアルゴリズム：<InlineMath math="S" /> 多項式の余りが 0 でなければ基底に加え、すべての組で余りが 0 になるまで繰り返す。</li>
                    <li>先頭項イデアルが加えるたびに真に大きくなるので、有限回で停止し、グレブナー基底を出力する。</li>
                    <li>先頭項が他の元の先頭項で割り切れる元は、除いてよい。</li>
                    <li>単項式順序によって、グレブナー基底の大きさは大きく変わる。最悪の計算量は二重指数的である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
