import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig10_1_1 } from '../figures/Figures';

export default function Section2_2_10_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                1変数の定積分は「曲線の下の面積」を求める計算でしたが、2変数関数の<strong>二重積分</strong>（Double integral）は「曲面の下の体積」を求める計算に相当します。
                本節では、まず最も単純な「長方形領域」における積分の定義（リーマン和）から出発し、それを一般的な形状の領域へと拡張します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン和による定義</h2>

            <p>
                <InlineMath math="xy" /> 平面上の閉長方形領域 <InlineMath math="D = [a, b] \times [c, d] = \{ (x, y) \mid a \le x \le b, \, c \le y \le d \}" /> 上で定義された有界な関数 <InlineMath math="f(x, y)" /> の積分を考えます。
                領域 <InlineMath math="D" /> を格子状の小さな長方形に分割し、それぞれの小長方形を底面、高さを <InlineMath math="f(x, y)" /> とする四角柱の体積を足し合わせることを考えます。
            </p>

            <ContentBox type="definition" title="Definition 10.1-1 (二重リーマン積分)">
                <p>
                    区間 <InlineMath math="[a, b]" /> を <InlineMath math="m" /> 個に、区間 <InlineMath math="[c, d]" /> を <InlineMath math="n" /> 個に分割し、<InlineMath math="D" /> を <InlineMath math="m \times n" /> 個の小長方形 <InlineMath math="D_{ij}" /> に分割する。
                    各 <InlineMath math="D_{ij}" /> の面積を <InlineMath math="\Delta A_{ij} = \Delta x_i \Delta y_j" /> とし、その中に任意の代表点 <InlineMath math="(x_{ij}^*, y_{ij}^*)" /> をとる。
                </p>
                <p className="mt-2">
                    このとき、<b>二重リーマン和</b>を
                </p>
                <BlockMath math="S_{m, n} = \sum_{i=1}^m \sum_{j=1}^n f(x_{ij}^*, y_{ij}^*) \Delta A_{ij}" />
                <p className="mt-2">
                    と定義する。分割の最大幅（対角線の長さの最大値）を <InlineMath math="0" /> に近づけたとき（すなわち <InlineMath math="m, n \to \infty" />）、代表点の選び方によらず <InlineMath math="S_{m, n}" /> がある一定の極限値 <InlineMath math="I" /> に収束するならば、関数 <InlineMath math="f" /> は <InlineMath math="D" /> 上で<b>可積分</b>（integrable）であるといい、その極限値を <InlineMath math="D" /> 上の<b>二重積分</b>と呼んで次のように表す：
                </p>
                <BlockMath math="\iint_D f(x, y) \, dA = \iint_D f(x, y) \, dx \, dy = I" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-1 (定数関数と簡単な関数の積分)">
                <p><InlineMath math="[0,1]^2" /> を <InlineMath math="n \times n" /> 等分し、代表点を右上の頂点 <InlineMath math="\left(\dfrac{i}{n}, \dfrac{j}{n}\right)" /> とする。<InlineMath math="f = 1" /> のリーマン和は <InlineMath math="\displaystyle \sum_{i,j}\dfrac{1}{n^2} = 1" /> であり、積分は <InlineMath math="1" /> である。<InlineMath math="f = x" /> では</p>
                <BlockMath math="\sum_{i=1}^n\sum_{j=1}^n\frac{i}{n}\cdot\frac{1}{n^2} = \frac{1}{n^3}\cdot n\cdot\frac{n(n+1)}{2} = \frac{n+1}{2n} \to \frac{1}{2}" />
                <p className="mt-2">であるから、積分は <InlineMath math="\dfrac{1}{2}" /> である（可積分性は Theorem 10.1-1 による）。</p>
            </ContentBox>

            <Figure label="Figure 10.1-1" caption={<><InlineMath math="[0,1]^2" /> を <InlineMath math="n\times n" /> 等分したリーマン和。代表点は右上の頂点 <InlineMath math="(i/n,j/n)" /> である。</>}>
                <Fig10_1_1 />
            </Figure>

            <p className="leading-relaxed">可積分でない関数の例を見ます。</p>

            <ContentBox type="example" title="Example 10.1-2 (可積分でない関数)">
                <p><InlineMath math="[0,1]^2" /> 上で、<InlineMath math="x, y" /> がともに有理数ならば <InlineMath math="f(x,y) = 1" />、それ以外は <InlineMath math="f(x,y) = 0" /> とする。どんなに細かい分割でも、各小長方形は両方の座標が有理数である点と、両方の座標が無理数である点を含む。代表点をすべて前者に取ればリーマン和は <InlineMath math="\sum\Delta A_{ij} = 1" /> であり、すべて後者に取れば <InlineMath math="0" /> である。代表点の取り方によって極限が異なるので、<InlineMath math="f" /> は可積分でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可積分性の条件</h2>

            <p>
                どのような関数であれば積分可能（リーマン和の極限が確実に定まる）と言えるのでしょうか。1変数の場合と同様に、連続性（関数が途切れていないこと）が最も強力かつ扱いやすい十分条件となります。
            </p>

            <ContentBox type="theorem" title="Theorem 10.1-1 (有界閉領域上の連続関数の可積分性)">
                <p>有界閉長方形 <InlineMath math="D = [a, b] \times [c, d]" /> 上の連続関数 <InlineMath math="f(x,y)" /> は、<InlineMath math="D" /> 上で可積分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[a,b]" /> を <InlineMath math="a = x_0 < \cdots < x_m = b" />、<InlineMath math="[c,d]" /> を <InlineMath math="c = y_0 < \cdots < y_n = d" /> と分割して、小長方形 <InlineMath math="D_{ij}" /> を作る。<InlineMath math="f" /> は有界閉集合 <InlineMath math="D_{ij}" /> 上で連続であるから、最大値定理により最大値 <InlineMath math="M_{ij}" /> と最小値 <InlineMath math="m_{ij}" /> が存在する。下ダルブー和 <InlineMath math="L(\Delta) = \sum m_{ij}\Delta A_{ij}" /> と上ダルブー和 <InlineMath math="U(\Delta) = \sum M_{ij}\Delta A_{ij}" /> を定めると、代表点を任意に選んだリーマン和 <InlineMath math="S" /> について <InlineMath math="L(\Delta) \le S \le U(\Delta)" /> が成り立つ。</p>
                <p className="mt-2">分割を細分すると、各 <InlineMath math="m_{ij}" /> は減らず各 <InlineMath math="M_{ij}" /> は増えないので、<InlineMath math="L" /> は増加し <InlineMath math="U" /> は減少する。2つの分割 <InlineMath math="\Delta, \Delta'" /> の共通細分 <InlineMath math="\Delta''" /> を考えると <InlineMath math="L(\Delta) \le L(\Delta'') \le U(\Delta'') \le U(\Delta')" /> であるから、任意の下ダルブー和は任意の上ダルブー和以下である。そこで <InlineMath math="\displaystyle I = \sup_\Delta L(\Delta)" /> とおくと、すべての分割 <InlineMath math="\Delta" /> について <InlineMath math="L(\Delta) \le I \le U(\Delta)" /> が成り立つ。</p>
                <p className="mt-2"><InlineMath math="f" /> は有界閉集合 <InlineMath math="D" /> 上で一様連続であるから、任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="\delta > 0" /> が存在し、距離が <InlineMath math="\delta" /> 未満の2点 <InlineMath math="P, P'" /> について <InlineMath math="|f(P) - f(P')| < \dfrac{\varepsilon}{\mathrm{Area}(D)}" /> が成り立つ。分割の最大幅（小長方形の対角線の最大値）<InlineMath math="|\Delta|" /> が <InlineMath math="\delta" /> 未満ならば、<InlineMath math="M_{ij} - m_{ij} < \dfrac{\varepsilon}{\mathrm{Area}(D)}" /> であるから <InlineMath math="U(\Delta) - L(\Delta) < \varepsilon" /> である。このとき、任意のリーマン和 <InlineMath math="S" /> は <InlineMath math="L(\Delta) \le S \le U(\Delta)" /> と <InlineMath math="L(\Delta) \le I \le U(\Delta)" /> より <InlineMath math="|S - I| \le U(\Delta) - L(\Delta) < \varepsilon" /> をみたす。よって、<InlineMath math="|\Delta| \to 0" /> のとき、リーマン和は代表点の取り方によらず <InlineMath math="I" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                連続関数が可積分であることを、具体的な関数のリーマン和で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 10.1-3 (積 <InlineMath math="xy" /> のリーマン和)</span>}>
                <p><InlineMath math="f(x,y) = xy" /> の <InlineMath math="[0,1]^2" /> 上のリーマン和を、<InlineMath math="n \times n" /> 等分、右上の頂点を代表点として計算すると</p>
                <BlockMath math="\begin{aligned} \sum_{i=1}^n\sum_{j=1}^n\frac{i}{n}\cdot\frac{j}{n}\cdot\frac{1}{n^2} &= \frac{1}{n^4}\left(\frac{n(n+1)}{2}\right)^2 \\ &= \frac{(n+1)^2}{4n^2} \to \frac{1}{4} \end{aligned}" />
                <p className="mt-2">となり、積分は <InlineMath math="\dfrac{1}{4}" /> である。</p>
            </ContentBox>

            <p>
                連続関数よりも広い関数のクラスについて、可積分性の判定条件を述べておきます。
            </p>

            <ContentBox type="remark" title="可積分性の判定条件">
                <p>可積分性は、<InlineMath math="f" /> が有界であり、不連続点の集合が面積 <InlineMath math="0" /> であることと同値です（ルベーグの判定条件）。この事実の証明は実解析と測度論で扱います。たとえば、グラフ上の点で不連続になる関数も、そのグラフは面積 <InlineMath math="0" /> なので可積分になります。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般領域上の積分</h2>

            <p>
                長方形についての定義だけでは実用上不便です。円や三角形など、一般的な形状の領域 <InlineMath math="D" /> 上での積分を定義するには、「領域の外側は関数値が <InlineMath math="0" /> である」という見方を導入して長方形領域の問題に帰着させます。
            </p>

            <ContentBox type="definition" title="Definition 10.1-2 (一般領域上の二重積分)">
                <p>
                    <InlineMath math="D" /> を <InlineMath math="xy" /> 平面上の有界な領域（ある十分に大きな長方形 <InlineMath math="R" /> にすっぽり収まる領域）とする。
                    <InlineMath math="f(x, y)" /> を <InlineMath math="D" /> 上で定義された関数とし、これを全平面に拡張した関数 <InlineMath math="\tilde{f}(x, y)" /> を次のように定義する：
                </p>
                <BlockMath math="\tilde{f}(x, y) = \begin{cases} f(x, y) & ((x, y) \in D) \\ 0 & ((x, y) \notin D) \end{cases}" />
                <p className="mt-2">
                    このとき、<InlineMath math="\tilde{f}" /> が長方形領域 <InlineMath math="R" /> 上で可積分であるならば、<InlineMath math="f" /> は <InlineMath math="D" /> 上で<b>可積分</b>であるといい、その積分を次のように定義する：
                </p>
                <BlockMath math="\iint_D f(x, y) \, dA = \iint_R \tilde{f}(x, y) \, dA" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-4 (円板上の積分)">
                <p><InlineMath math="D = \{x^2 + y^2 \le 1\}" /> 上で <InlineMath math="f = 1" /> を積分する。<InlineMath math="D" /> を含む長方形 <InlineMath math="R = [-1,1]^2" /> を <InlineMath math="n \times n" /> 等分し、拡張 <InlineMath math="\tilde{f} = 1_D" /> のリーマン和を作ると、それは（代表点が <InlineMath math="D" /> に入る小長方形の数）<InlineMath math="\times \left(\dfrac{2}{n}\right)^2" /> である。<InlineMath math="D" /> の境界にかかる小長方形の面積の和は <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束するので、リーマン和は <InlineMath math="D" /> の面積に収束し、<InlineMath math="\displaystyle\iint_D 1\,dA = \int_{-1}^1 2\sqrt{1 - x^2}\,dx = \pi" /> となる。</p>
            </ContentBox>

            <p>
                ※ この定義により、積分の対象は「関数自体」だけでなく、「領域の境界の形状」にも依存するようになります。<InlineMath math="\tilde{f}" /> は領域 <InlineMath math="D" /> の境界線において不連続になる可能性が高いため、境界線の面積（ルベーグ測度）が <InlineMath math="0" /> であること（例えば滑らかな曲線や折れ線で囲まれていること）が、この積分が定まるための重要な要件となります（Jordan可測性）。
            </p>


            <ContentBox type="remark" title="面積確定でない領域">
                <p>境界が面積をもつような領域（面積確定でない領域）では、<InlineMath math="\tilde{f}" /> が可積分にならず、積分が定義できないことがあります。たとえば、<InlineMath math="[0,1]^2" /> の中の有理点全体の集合上では、Example 10.1-2 の関数のように積分が定義できません。この困難は、測度論のルベーグ積分によって解消されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では「二重積分の定義」を学びました。大切な点を次に整理します。続く §10.2 では「累次積分とフビニの定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二重積分は、領域を細かく分割したリーマン和の極限として定義され、幾何学的には「曲面の下の体積」を表す。</li>
                    <li>有界閉領域上で連続な関数は、常に可積分である。</li>
                    <li>一般領域上の積分は、領域外で関数値を <InlineMath math="0" /> とした関数を長方形領域で積分することに帰着させて定義される。</li>
                    <li>有界閉長方形上の連続関数は可積分であり、一般領域上の積分は領域外で <InlineMath math="0" /> とした拡張の積分として定義される。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
