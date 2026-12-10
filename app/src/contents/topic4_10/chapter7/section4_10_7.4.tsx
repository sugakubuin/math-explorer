import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GaugeTheoryOutlook() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">4次元の滑らかな多様体を調べる強力な道具は、微分方程式の解の空間（モジュライ空間）を使うゲージ理論です。本節では、この理論の線型代数的な土台である、4次元の2次微分形式の自己双対・反自己双対分解を証明します。そのうえで、ゲージ理論の考え方を、これまでに学んだ横断性やオイラー類と結びつけて展望します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2次微分形式の自己双対分解</h2>

            <p className="leading-relaxed"><InlineMath math="\mathbb{R}^4" /> の標準基底 <InlineMath math="e_1, e_2, e_3, e_4" /> の双対基底を <InlineMath math="e^1, \dots, e^4" /> とし、<InlineMath math="e^{ij} = e^i \wedge e^j" />、体積形式を <InlineMath math="\mathrm{vol} = e^{1234}" /> と書きます。2次の外積代数 <InlineMath math="\Lambda^2 \mathbb{R}^4" /> は、<InlineMath math="e^{ij}" />（<InlineMath math="i < j" />）を基底とする6次元空間で、内積は、これらを正規直交とすることで定まります。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (ホッジ star 作用素)">
                <p><InlineMath math="\Lambda^2 \mathbb{R}^4" /> 上の線型写像 <InlineMath math="\star : \Lambda^2 \mathbb{R}^4 \to \Lambda^2 \mathbb{R}^4" /> を、すべての <InlineMath math="\alpha, \beta \in \Lambda^2 \mathbb{R}^4" /> に対し、次を満たすものとして定める。これを<b>ホッジ star 作用素</b>（Hodge star operator）という。</p>
                <BlockMath math="\alpha \wedge \star\beta = \langle \alpha, \beta \rangle \, \mathrm{vol}" />
            </ContentBox>

            <p className="leading-relaxed">基底への作用を具体的に書き下します。</p>

            <ContentBox type="example" title="Example 7.4-1 (star の具体形)">
                <p>基底への作用は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} \star e^{12} &= e^{34}, \quad \star e^{13} = -e^{24}, \quad \star e^{14} = e^{23}, \\ \star e^{34} &= e^{12}, \quad \star e^{24} = -e^{13}, \quad \star e^{23} = e^{14} \end{aligned}" />
                <p>確認として、<InlineMath math="e^{13} \wedge \star e^{13} = -e^{13} \wedge e^{24} = -e^{1324} = e^{1234}" /> で、<InlineMath math="\langle e^{13}, e^{13} \rangle = 1" /> と合う。</p>
            </ContentBox>

            <p className="leading-relaxed">この作用素は2乗が恒等写像になるため、固有空間への分解が得られます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (自己双対分解)">
                <p><InlineMath math="\star^2 = \mathrm{id}" /> であり、<InlineMath math="\Lambda^2 \mathbb{R}^4 = \Lambda^+ \oplus \Lambda^-" /> と直和分解される。ここで、<InlineMath math="\Lambda^\pm = \{\alpha \mid \star\alpha = \pm\alpha\}" /> は、ともに3次元である。基底は、次で与えられる。</p>
                <BlockMath math="\begin{aligned} \Lambda^+ &: e^{12} + e^{34}, \ e^{13} - e^{24}, \ e^{14} + e^{23} \\ \Lambda^- &: e^{12} - e^{34}, \ e^{13} + e^{24}, \ e^{14} - e^{23} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 7.4-1 より、<InlineMath math="\star" /> は、<InlineMath math="e^{12} \leftrightarrow e^{34}" />、<InlineMath math="e^{13} \leftrightarrow -e^{24}" />、<InlineMath math="e^{14} \leftrightarrow e^{23}" /> を、それぞれ入れ替える。したがって、<InlineMath math="\star^2 = \mathrm{id}" /> である。各対 <InlineMath math="\{a, b\}" /> で、<InlineMath math="a + \star a" /> は固有値 <InlineMath math="+1" /> の、<InlineMath math="a - \star a" /> は固有値 <InlineMath math="-1" /> の固有ベクトルで、これらは、対ごとに独立である。3つの対から、各固有空間は3次元になり、全体で6次元の空間を張る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">自己双対形式の例を挙げます。</p>

            <ContentBox type="example" title="Example 7.4-2 (自己双対形式の例)">
                <p><InlineMath math="\omega = e^{12} + e^{34}" /> は <InlineMath math="\star\omega = \omega" /> を満たすので、<InlineMath math="\omega \in \Lambda^+" /> である（<InlineMath math="\mathbb{R}^4 = \mathbb{C}^2" /> のケーラー形式）。一方、<InlineMath math="e^{12} - e^{34} \in \Lambda^-" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この分解が、前節の交差形式の符号と対応します。</p>

            <ContentBox type="proposition" title="Proposition 7.4-2 (自己双対形式の2乗)">
                <p><InlineMath math="\alpha \in \Lambda^\pm" /> ならば、次が成り立つ。</p>
                <BlockMath math="\alpha \wedge \alpha = \pm |\alpha|^2 \, \mathrm{vol}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Definition 7.4-1 で <InlineMath math="\beta = \alpha" /> とおくと、<InlineMath math="\alpha \in \Lambda^\pm" /> なので、<InlineMath math="\star\alpha = \pm\alpha" /> であり、<InlineMath math="\pm \alpha \wedge \alpha = \langle \alpha, \alpha \rangle \mathrm{vol}" /> を得る。両辺に <InlineMath math="\pm 1" /> を掛ければよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な形式で、数値を確かめます。</p>

            <ContentBox type="example" title="Example 7.4-3 (数値による確認)">
                <p><InlineMath math="\alpha = e^{12} + e^{34}" /> では、<InlineMath math="\alpha \wedge \alpha = 2 e^{1234}" /> で、<InlineMath math="|\alpha|^2 = 2" /> と合う。<InlineMath math="\alpha = e^{12} - e^{34}" /> では、<InlineMath math="\alpha \wedge \alpha = -2 e^{1234}" /> で、<InlineMath math="-|\alpha|^2 = -2" /> と合う。</p>
            </ContentBox>

            <p className="leading-relaxed">向き付けられた閉4次元リーマン多様体では、2次調和形式の空間が、<InlineMath math="\star" /> によって、自己双対部分と反自己双対部分に分かれ、それぞれの次元が <InlineMath math="b_2^+" />、<InlineMath math="b_2^-" /> になります（ホッジ理論による）。これが、符号数 <InlineMath math="\sigma = b_2^+ - b_2^-" /> の、微分幾何的な意味です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ゲージ理論の考え方</h2>

            <p className="leading-relaxed">ゲージ理論は、Proposition 7.4-1 の分解を、微分方程式に応用します。主束の接続 <InlineMath math="A" /> の曲率 <InlineMath math="F_A" /> は、2次微分形式です。これを <InlineMath math="F_A = F_A^+ + F_A^-" /> と分解し、反自己双対方程式 <InlineMath math="F_A^+ = 0" />（インスタントン方程式）を考えます。</p>

            <p className="leading-relaxed">次に、ゲージ理論の基本的な発想を述べます。</p>

            <ContentBox type="remark" title="モジュライ空間と横断性の役割">
                <p>解の空間をゲージ変換の群で割った<b>モジュライ空間</b> <InlineMath math="\mathcal{M}" /> は、接続の空間上の、ある切断の零点集合として得られます。これは、Section 4.4 のオイラー類が、切断の零点集合で与えられたのと、同じ構造です。したがって、Theorem 1.4-1 のパラメータ付き横断性により、リーマン計量を摂動すれば、<InlineMath math="\mathcal{M}" /> は、滑らかな有限次元多様体になります。この多様体の（コンパクト化の）ホモロジー類に、<InlineMath math="H_2" /> のコホモロジー類を評価して、整数を得るのが、<b>ドナルドソン不変量</b>です。ドナルドソン不変量は、微分構造に依存し、同相だが微分同相でない4次元多様体を区別します。同様の考え方は、ディラック作用素を用いる<b>ザイバーグ＝ウィッテン方程式</b>にも適用され、より扱いやすい不変量を与えます。ここでは、証明は与えていません。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、ゲージ理論の代表的な成果を挙げます。</p>

            <ContentBox type="remark" title="ドナルドソンの定理とその意味">
                <p>ドナルドソンは、<InlineMath math="SU(2)" />-インスタントンのモジュライ空間の構造を調べて、次を示しました。単連結な閉4次元の滑らかな多様体の交差形式が、正定値ならば、<InlineMath math="\mathbb{Z}^n" /> 上の標準形式（単位行列）と同値です。これは、フリードマンが構成した位相多様体のうち、<InlineMath math="E_8" /> 格子を交差形式にもつものが、滑らかな構造をもたないことを意味します。位相的な4次元多様体と、滑らかな4次元多様体との間には、本質的な隔たりがあります。証明は与えていません。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbb{R}^4" /> の2次微分形式の空間は、<InlineMath math="\star^2 = \mathrm{id}" /> により、自己双対部分 <InlineMath math="\Lambda^+" /> と、反自己双対部分 <InlineMath math="\Lambda^-" /> に、3次元ずつ分解される。</li>
                    <li><InlineMath math="\alpha \in \Lambda^\pm" /> では、<InlineMath math="\alpha \wedge \alpha = \pm|\alpha|^2 \mathrm{vol}" /> で、交差形式の符号数と対応する。</li>
                    <li>ゲージ理論は、曲率方程式の解のモジュライ空間を、横断性で多様体にし、その不変量で、4次元の微分構造を調べる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
