import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function SectionVectorSpaceOrientation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                平面の回転には「反時計回り」と「時計回り」があり、空間の座標系には「右手系」と「左手系」があります。この区別を、線形代数の言葉で一般の次元に定式化したものが「向き」です。この節では、基底の変換行列の行列式の符号で向きを定義し、§4.3 の行列式やウェッジ積を使って向きを記述します。この章では <InlineMath math="K = \mathbb{R}" /> とし、<InlineMath math="V" /> を <InlineMath math="n" /> 次元実ベクトル空間（<InlineMath math="n \geq 1" />）とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">向きの定義</h2>

            <p className="leading-relaxed">
                <InlineMath math="2" /> つの順序付き基底を、変換行列の行列式の符号で比べます。変換行列は可逆なので、行列式は <InlineMath math="0" /> ではなく、符号は正か負のどちらかです（Theorem 4.3-1）。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (同じ向きの基底)">
                <p><InlineMath math="V" /> の順序付き基底 <InlineMath math="(v_1, \ldots, v_n)" />、<InlineMath math="(w_1, \ldots, w_n)" /> の変換行列を <InlineMath math="P = (P^i{}_j)" />（<InlineMath math="\displaystyle w_j = \sum_i P^i{}_j v_i" />）とする。</p>
                <BlockMath math="\det P > 0" />
                <p>が成り立つとき、<InlineMath math="2" /> つの基底は<b>同じ向き（same orientation）</b>であるという。<InlineMath math="\det P < 0" /> のとき、<b>逆の向き</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (向きの比較)">
                <p><InlineMath math="\mathbb{R}^2" /> の標準基底 <InlineMath math="(e_1, e_2)" /> と比べる。</p>
                <p className="mt-2">(1) <InlineMath math="(e_2, e_1)" /> の変換行列は <InlineMath math="\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" /> で <InlineMath math="\det P = -1" /> なので、逆の向きである。</p>
                <p className="mt-2">(2) <InlineMath math="(e_1 + e_2, e_1 - e_2)" /> の変換行列は <InlineMath math="\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" /> で <InlineMath math="\det P = -2" /> なので、逆の向きである。</p>
                <p className="mt-2">(3) <InlineMath math="(e_1 + e_2, -e_1 + e_2)" /> の変換行列は <InlineMath math="\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}" /> で <InlineMath math="\det P = 2" /> なので、同じ向きである。この基底は標準基底を <InlineMath math="45^\circ" /> 回転して <InlineMath math="\sqrt{2}" /> 倍したものである。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<><InlineMath math="\mathbb{R}^2" /> の基底の向きの比較。弧の矢印は 1 番目から 2 番目の基底ベクトルへの回転の向きを表す。</>}>
                <Fig5_1_1 />
            </Figure>

            <p className="leading-relaxed">
                「同じ向き」は同値関係であり、基底全体はちょうど <InlineMath math="2" /> つの類に分かれます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (向きの同値類)">
                <p>「同じ向き」は <InlineMath math="V" /> の順序付き基底全体の上の同値関係であり、その同値類はちょうど <InlineMath math="2" /> つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>基底 <InlineMath math="\mathcal{B}" /> から <InlineMath math="\mathcal{B}'" /> への変換行列を <InlineMath math="P_{\mathcal{B}\mathcal{B}'}" /> と書く。<InlineMath math="P_{\mathcal{B}\mathcal{B}} = E" />、<InlineMath math="P_{\mathcal{B}'\mathcal{B}} = P_{\mathcal{B}\mathcal{B}'}^{-1}" />、<InlineMath math="P_{\mathcal{B}\mathcal{B}''} = P_{\mathcal{B}\mathcal{B}'} P_{\mathcal{B}'\mathcal{B}''}" /> である（2-1 線形代数学II §3.5）。Theorem 4.3-1 より、行列式はそれぞれ <InlineMath math="1" />、<InlineMath math="(\det P_{\mathcal{B}\mathcal{B}'})^{-1}" />、<InlineMath math="\det P_{\mathcal{B}\mathcal{B}'} \det P_{\mathcal{B}'\mathcal{B}''}" /> となり、正の数について反射律・対称律・推移律が成り立つ。</p>
                <p className="mt-2">基底 <InlineMath math="\mathcal{B} = (v_1, \ldots, v_n)" /> を固定し、<InlineMath math="\mathcal{B}^- = (-v_1, v_2, \ldots, v_n)" /> とおく。変換行列は <InlineMath math="\mathrm{diag}(-1, 1, \ldots, 1)" /> で行列式 <InlineMath math="-1" /> なので、<InlineMath math="\mathcal{B}" /> と <InlineMath math="\mathcal{B}^-" /> は別の類に属する。任意の基底 <InlineMath math="\mathcal{C}" /> は、<InlineMath math="\det P_{\mathcal{B}\mathcal{C}} > 0" /> なら <InlineMath math="\mathcal{B}" /> と同じ類に属する。<InlineMath math="\det P_{\mathcal{B}\mathcal{C}} < 0" /> なら <InlineMath math="\det P_{\mathcal{B}^-\mathcal{C}} = \det P_{\mathcal{B}^-\mathcal{B}} \det P_{\mathcal{B}\mathcal{C}} > 0" /> なので <InlineMath math="\mathcal{B}^-" /> と同じ類に属する。よって類はちょうど <InlineMath math="2" /> つである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="2" /> つの類のどちらを「正」とするかは、空間の構造からは決まりません。それを選ぶことが向き付けです。
            </p>

            <ContentBox type="definition" title="Definition 5.1-2 (向き)">
                <p>Proposition 5.1-1 の <InlineMath math="2" /> つの同値類の一方を選ぶことを、<InlineMath math="V" /> の<b>向き付け（orientation）</b>といい、選んだ類を<b>向き</b>という。向きを選んだ空間を<b>向き付けられたベクトル空間（oriented vector space）</b>という。選んだ類に属する基底を<b>正の基底（positively oriented basis）</b>、他方の類に属する基底を<b>負の基底</b>という。<InlineMath math="\mathbb{R}^n" /> では、標準基底 <InlineMath math="(e_1, \ldots, e_n)" /> を含む類を<b>標準的な向き</b>とする。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.1-2 (<InlineMath math="\mathbb{R}^3" /> の正の基底)</span>}>
                <p><InlineMath math="\mathbb{R}^3" /> に標準的な向きを入れる。標準基底を並べ替えた基底 <InlineMath math="(e_{\sigma(1)}, e_{\sigma(2)}, e_{\sigma(3)})" /> の変換行列は置換行列で、行列式は <InlineMath math="\mathrm{sgn}(\sigma)" /> である（ライプニッツの公式（Theorem 4.3-2）で <InlineMath math="0" /> でない項は <InlineMath math="\sigma" /> の項だけである）。</p>
                <p className="mt-2">(1) <InlineMath math="(e_2, e_1, e_3)" /> は互換 <InlineMath math="(1\ 2)" /> に対応し、<InlineMath math="\mathrm{sgn} = -1" /> なので負の基底である。</p>
                <p className="mt-2">(2) <InlineMath math="(e_2, e_3, e_1)" /> は巡回置換 <InlineMath math="(1\ 2\ 3)" /> に対応し、<InlineMath math="\mathrm{sgn} = 1" /> なので正の基底である。</p>
                <p className="mt-2">巡回的に並べ替えても向きが変わらないことは、右手系の <InlineMath math="x, y, z" /> 軸を <InlineMath math="y, z, x" /> と読み替えても右手系であることに対応する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">外積による向きの記述</h2>

            <p className="leading-relaxed">
                Chapter 4 の道具を使うと、向きを「<InlineMath math="1" /> 次元空間 <InlineMath math="\Lambda^n V" /> の中の半直線」として捉えることができます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (向きとウェッジ積)">
                <p>基底 <InlineMath math="(v_i)" />、<InlineMath math="(w_i)" /> の変換行列を <InlineMath math="P" /> とすると</p>
                <BlockMath math="w_1 \wedge \cdots \wedge w_n = \det P \cdot v_1 \wedge \cdots \wedge v_n" />
                <p>が成り立つ。したがって、<InlineMath math="2" /> つの基底が同じ向きであることと、<InlineMath math="w_1 \wedge \cdots \wedge w_n" /> が <InlineMath math="v_1 \wedge \cdots \wedge v_n" /> の正の数倍であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(v_i) = w_i" /> で定まる <InlineMath math="f \in \mathrm{End}(V)" /> を考える。<InlineMath math="\displaystyle f(v_j) = \sum_i P^i{}_j v_i" /> なので、基底 <InlineMath math="(v_i)" /> に関する <InlineMath math="f" /> の表現行列は <InlineMath math="P" /> であり、<InlineMath math="\det f = \det P" /> である（Theorem 4.3-2）。Definition 4.3-2 より</p>
                <BlockMath math="\begin{aligned} w_1 \wedge \cdots \wedge w_n &= f(v_1) \wedge \cdots \wedge f(v_n) \\ &= \det P \cdot v_1 \wedge \cdots \wedge v_n \end{aligned}" />
                <p>である。<InlineMath math="v_1 \wedge \cdots \wedge v_n \neq 0" />（Theorem 4.2-1）なので、後半が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 5.1-2 を使えば、変換行列を書かずにウェッジ積の計算だけで向きを判定できます。
            </p>

            <ContentBox type="example" title="Example 5.1-3 (ウェッジ積による向きの判定)">
                <p><InlineMath math="\mathbb{R}^2" /> の基底 <InlineMath math="((1, 2), (3, 4))" /> について</p>
                <BlockMath math="\begin{aligned} (e_1 + 2e_2) \wedge (3e_1 + 4e_2) &= 4\, e_1 \wedge e_2 + 6\, e_2 \wedge e_1 \\ &= -2\, e_1 \wedge e_2 \end{aligned}" />
                <p>である。係数 <InlineMath math="-2" /> が負なので、この基底は標準的な向きに関して負の基底である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">向きを保つ線形写像</h2>

            <p className="leading-relaxed">
                次に、線形写像が向きをどう変えるかを考えます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-3 (向きを保つ写像)">
                <p>向き付けられたベクトル空間 <InlineMath math="V, W" /> の間の線形同型 <InlineMath math="f : V \to W" /> が、<InlineMath math="V" /> の正の基底 <InlineMath math="(v_i)" /> を <InlineMath math="W" /> の正の基底 <InlineMath math="(f(v_i))" /> に移すとき、<InlineMath math="f" /> は<b>向きを保つ（orientation-preserving）</b>という。負の基底に移すとき、<b>向きを反転する（orientation-reversing）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 (向きの保存と反転)">
                <p>(1) <InlineMath math="\mathbb{R}^2" /> の角 <InlineMath math="\theta" /> の回転 <InlineMath math="R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}" /> は、<InlineMath math="(e_1, e_2)" /> を変換行列 <InlineMath math="R_\theta" />（行列式 <InlineMath math="\cos^2\theta + \sin^2\theta = 1" />）の基底に移すので、向きを保つ。</p>
                <p className="mt-2">(2) <InlineMath math="x" /> 軸に関する鏡映 <InlineMath math="(x, y) \mapsto (x, -y)" /> は <InlineMath math="(e_1, e_2)" /> を <InlineMath math="(e_1, -e_2)" /> に移し、変換行列の行列式は <InlineMath math="-1" /> なので、向きを反転する。</p>
                <p className="mt-2">(3) <InlineMath math="-\mathrm{id}_{\mathbb{R}^n}" /> は <InlineMath math="(e_i)" /> を <InlineMath math="(-e_i)" /> に移し、変換行列の行列式は <InlineMath math="(-1)^n" /> なので、<InlineMath math="n" /> が偶数のときだけ向きを保つ。<InlineMath math="\mathbb{R}^3" /> の原点対称は向きを反転する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="V = W" /> の場合には、向きを保つかどうかは行列式の符号だけで決まり、向きの選び方にもよりません。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-3 (行列式による判定)">
                <p><InlineMath math="V" /> を向き付けられたベクトル空間とし、<InlineMath math="f \in GL(V)" /> とする。<InlineMath math="f" /> が向きを保つための必要十分条件は</p>
                <BlockMath math="\det f > 0" />
                <p>である。特に、この性質は <InlineMath math="V" /> にどちらの向きを選んでも変わらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正の基底 <InlineMath math="(v_i)" /> をとる。<InlineMath math="(v_i)" /> から <InlineMath math="(f(v_i))" /> への変換行列は、<InlineMath math="(v_i)" /> に関する <InlineMath math="f" /> の表現行列 <InlineMath math="A" /> であり、<InlineMath math="\det A = \det f" /> である（Theorem 4.3-2）。よって <InlineMath math="(f(v_i))" /> が <InlineMath math="(v_i)" /> と同じ向き、すなわち正の基底であることは <InlineMath math="\det f > 0" /> と同値である。<InlineMath math="\det f" /> は向きの選択を使わずに定まるので、結論は向きの選び方によらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、向きの概念が物理や化学でどのように現れるかを補足します。
            </p>

            <ContentBox type="remark" title="右手系と鏡像">
                <p><InlineMath math="\mathbb{R}^3" /> の「右手系」「左手系」の区別は、<InlineMath math="2" /> つの向きのどちらを選ぶかということにほかなりません。数学的にはどちらを正としても対等で、どちらが右手系かを決めているのは人間の手の形という物理的な約束です。鏡に映すこと（鏡映）は向きを反転する写像なので、右手系を左手系に移します。化学では、互いに鏡像の関係にあって回転では重ね合わせられない分子を鏡像異性体（キラルな分子）といいます。これは、向きを反転する変換では移り合うが、向きを保つ変換（回転）では移り合わないことと言い換えられます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ベクトル空間の向き」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「体積形式」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="2" /> つの基底は、変換行列の行列式が正のとき同じ向きであり、基底全体はちょうど <InlineMath math="2" /> つの向きの類に分かれる。</li>
                    <li>向き付けとは一方の類を選ぶことで、<InlineMath math="\mathbb{R}^n" /> の標準的な向きは標準基底の類である。</li>
                    <li><InlineMath math="w_1 \wedge \cdots \wedge w_n = \det P \cdot v_1 \wedge \cdots \wedge v_n" /> により、向きはウェッジ積の係数の符号で判定できる。</li>
                    <li><InlineMath math="f \in GL(V)" /> が向きを保つことと <InlineMath math="\det f > 0" /> は同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
