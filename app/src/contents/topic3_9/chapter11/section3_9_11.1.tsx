import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PresentationMatrices() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この章では、PID 上の有限生成加群を完全に分類します。その第一歩として、加群を「生成元」と「生成元の間の関係」で記述し、関係を行列（表示行列）にまとめます。こうすると、加群の分類は行列の変形の問題に帰着されます。この章では <InlineMath math="R" /> は可換環とし、11.2 節以降では主に PID を考えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">生成元と関係</h2>

            <p className="leading-relaxed">
                有限生成加群は自由加群の商として表せました（Proposition 10.3-2）。ネーター環上では、割る部分加群も有限生成になります。
            </p>

            <ContentBox type="proposition" title="Proposition 11.1-1 (生成元と関係による表示)">
                <p><InlineMath math="R" />-加群 <InlineMath math="M" /> が <InlineMath math="m_1, \ldots, m_n" /> で生成されるとする。<InlineMath math="\pi : R^n \to M" />、<InlineMath math="\displaystyle \pi(r_1, \ldots, r_n) = \sum_i r_i m_i" /> は全射準同型で、<InlineMath math="K = \ker\pi" /> とおくと <InlineMath math="M \cong R^n/K" /> である。さらに <InlineMath math="R" /> がネーター環ならば、<InlineMath math="K" /> は有限生成である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pi" /> は標準基底 <InlineMath math="e_i" /> を <InlineMath math="m_i" /> に写す準同型であり（Proposition 10.3-2）、像は <InlineMath math="m_1, \ldots, m_n" /> を含む部分加群なので <InlineMath math="M" /> に等しい。準同型定理より <InlineMath math="M \cong R^n/K" /> である。<InlineMath math="R" /> がネーター環なら、有限生成加群 <InlineMath math="R^n" /> の部分加群 <InlineMath math="K" /> は有限生成である（Theorem 10.4-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="K" /> の元 <InlineMath math="(r_1, \ldots, r_n)" /> は、生成元の間の関係 <InlineMath math="\displaystyle \sum_i r_i m_i = 0" /> を表します。<InlineMath math="K" /> の生成元 <InlineMath math="k_1, \ldots, k_m" /> を列ベクトルとして並べると行列が得られ、<InlineMath math="K" /> はその列ベクトルの一次結合全体、すなわち行列の像になります。
            </p>

            <ContentBox type="definition" title="Definition 11.1-1 (表示行列)">
                <p><InlineMath math="A" /> を <InlineMath math="R" /> の元を成分とする <InlineMath math="n \times m" /> 行列とし、<InlineMath math="AR^m = \{Av \mid v \in R^m\}" />（<InlineMath math="A" /> の列ベクトルが生成する <InlineMath math="R^n" /> の部分加群）とおく。<InlineMath math="R" />-加群 <InlineMath math="M" /> について</p>
                <BlockMath math="M \cong R^n / AR^m" />
                <p>が成り立つとき、<InlineMath math="A" /> を <InlineMath math="M" /> の<b>表示行列</b>（presentation matrix）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-1 (関係から表示行列を作る)">
                <p>生成元 <InlineMath math="e_1, e_2" /> と関係</p>
                <BlockMath math="2e_1 + 6e_2 = 0, \quad 4e_1 + 8e_2 = 0" />
                <p>で定まる <InlineMath math="\mathbb{Z}" />-加群 <InlineMath math="M = \mathbb{Z}^2/K" />、<InlineMath math="K = \mathbb{Z}(2, 6) + \mathbb{Z}(4, 8)" /> を考える。関係の係数を列に並べると</p>
                <BlockMath math="A = \begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix}" />
                <p>であり、<InlineMath math="K = A\mathbb{Z}^2" /> なので <InlineMath math="A" /> は <InlineMath math="M" /> の表示行列である。この行列のままでは <InlineMath math="M" /> がどんな群かは分からない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表示行列の変形</h2>

            <p className="leading-relaxed">
                表示行列は一通りではありません。生成元や関係を取り替えると、表示行列は可逆行列を左右から掛けたものに変わりますが、表す加群は同型のままです。
            </p>

            <ContentBox type="proposition" title="Proposition 11.1-2 (可逆行列による変形)">
                <p><InlineMath math="A" /> を <InlineMath math="n \times m" /> 行列、<InlineMath math="P" /> を <InlineMath math="n" /> 次、<InlineMath math="Q" /> を <InlineMath math="m" /> 次の可逆行列（逆行列の成分も <InlineMath math="R" /> の元であるもの）とする。このとき</p>
                <BlockMath math="R^n / AR^m \cong R^n / PAQR^m" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Q" /> は可逆なので <InlineMath math="QR^m = R^m" /> であり、<InlineMath math="PAQR^m = P(AR^m)" /> である。<InlineMath math="v \mapsto Pv" /> は <InlineMath math="R^n" /> の自己同型で、部分加群 <InlineMath math="AR^m" /> を <InlineMath math="P(AR^m)" /> の上に写す。よって合成 <InlineMath math="R^n \xrightarrow{P} R^n \to R^n/P(AR^m)" /> は全射で核が <InlineMath math="AR^m" /> となり、準同型定理より主張の同型を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                実際の計算では、次の基本変形を繰り返します。
            </p>

            <ContentBox type="definition" title="Definition 11.1-2 (基本変形)">
                <p>行列に対する次の操作を<b>行基本変形</b>という。</p>
                <p className="mt-2">(1) 2 つの行を入れ替える。</p>
                <p className="mt-2">(2) ある行を単元倍する。</p>
                <p className="mt-2">(3) ある行の <InlineMath math="c" /> 倍（<InlineMath math="c \in R" />）を別の行に加える。</p>
                <p className="mt-2">列についての同様の操作を<b>列基本変形</b>という。行基本変形は可逆な基本行列を左から掛けること、列基本変形は右から掛けることに当たる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-2 (表示行列の簡約)">
                <p>Example 11.1-1 の <InlineMath math="A" /> に、第 2 行から第 1 行の 3 倍を引き、第 2 列から第 1 列の 2 倍を引き、第 2 行を <InlineMath math="-1" /> 倍すると</p>
                <BlockMath math="\begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix} \to \begin{pmatrix} 2 & 4 \\ 0 & -4 \end{pmatrix} \to \begin{pmatrix} 2 & 0 \\ 0 & -4 \end{pmatrix} \to \begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix}" />
                <p>となる。Proposition 11.1-2 より</p>
                <BlockMath math="M \cong \mathbb{Z}^2 / (2\mathbb{Z} \oplus 4\mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}" />
                <p>である。最後の同型は <InlineMath math="(a, b) \mapsto (\bar{a}, \bar{b})" /> に準同型定理を適用して得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                表示行列の考え方は、線形代数学で学んだ行列表示を拡張したものです。
            </p>

            <ContentBox type="remark" title="線形写像の行列表示との関係">
                <p>表示行列 <InlineMath math="A" /> は、線形写像 <InlineMath math="R^m \to R^n" />、<InlineMath math="v \mapsto Av" /> の行列表示であり、加群 <InlineMath math="M" /> はその余核（cokernel）<InlineMath math="R^n/\mathrm{Im}\, A" /> です。体上では、基本変形で <InlineMath math="A" /> を <InlineMath math="\mathrm{diag}(1, \ldots, 1, 0, \ldots, 0)" /> にでき、余核の次元が <InlineMath math="n - \mathrm{rank}\, A" /> と分かります。PID 上では、対角成分に <InlineMath math="1" /> 以外の元が残り、それが加群のねじれを表します。行の変形は生成元の取り替え、列の変形は関係の取り替えに当たります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§11.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限生成加群は <InlineMath math="R^n/K" /> と表され、ネーター環上では関係の加群 <InlineMath math="K" /> も有限生成である。</li>
                    <li><InlineMath math="M \cong R^n/AR^m" /> となる行列 <InlineMath math="A" /> を表示行列といい、関係の係数を列に並べて得られる。</li>
                    <li>可逆行列 <InlineMath math="P, Q" /> について <InlineMath math="PAQ" /> は同型な加群を表すので、基本変形で表示行列を簡約できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
