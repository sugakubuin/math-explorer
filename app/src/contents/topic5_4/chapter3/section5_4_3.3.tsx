import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigCatenoidPair } from '../figures/Figures';

export default function PlateauProblem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">針金で作った閉じた輪（空間内の閉曲線）をシャボン液に浸すと、輪を縁とする膜が張ります。膜は、表面張力で面積が小さくなる形をとります。針金の輪を与えたとき、それを境界とする、面積最小の曲面が存在するか、という問題を、ラグランジュ（1760 年）以来の問題としてプラトー問題といいます。19 世紀にシャボン膜の実験をしたプラトーにちなんだ名前です。</p>

            <p className="leading-relaxed">面積は、曲面のパラメータ表示の取り方によらないため、扱いにくい汎関数です。ダグラス（1931）とラドー（1930）は、面積の代わりに、ディリクレ積分（エネルギー）を最小にすることで、円板と同相な曲面についての解を構成しました。この節では、エネルギーと面積の関係を示し、ダグラス＝ラドーの定理の証明の、骨格を述べます。細部の解析（コンパクト性、境界での連続性）は概略にとどめ、最後に、2 つの同軸の円を境界とするカテノイドの例で、面積最小の曲面が、期待とは異なる形をとりうることを数値で見ます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エネルギーと面積</h2>

            <p className="leading-relaxed">円板 <InlineMath math="D = \{(u, v) : u^2 + v^2 < 1\}" /> から <InlineMath math="\mathbb{R}^N" /> への写像 <InlineMath math="X" /> を、円板型の曲面のパラメータ表示とみなします。面積とエネルギーを、次で定めます。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (面積とエネルギー)">
                <p><InlineMath math="X \in C^1(D, \mathbb{R}^N)" /> に対し、<b>面積（area）</b>と<b>エネルギー（energy、ディリクレ積分）</b>を、次で定める。</p>
                <BlockMath math="\begin{aligned}A(X) &= \int_D|X_u \wedge X_v|\,du\,dv \\ E(X) &= \frac{1}{2}\int_D\bigl(|X_u|^2 + |X_v|^2\bigr)\,du\,dv\end{aligned}" />
                <p>ここで、<InlineMath math="|X_u \wedge X_v|^2 = |X_u|^2|X_v|^2 - \langle X_u, X_v\rangle^2" /> である。また、<InlineMath math="X" /> が<b>共形的（conformal）</b>であるとは、<InlineMath math="|X_u| = |X_v|" /> かつ <InlineMath math="\langle X_u, X_v\rangle = 0" /> が成り立つことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (平面の円板のパラメータ表示)">
                <p><InlineMath math="X(u, v) = (u, v, 0)" /> は共形的で、<InlineMath math="|X_u \wedge X_v| = 1" /> なので、<InlineMath math="A(X) = \pi" />、<InlineMath math="\displaystyle E(X) = \tfrac12\displaystyle\int_D2 = \pi" /> である。</p>
                <p>一方、<InlineMath math="X(u, v) = (2u, v, 0)" /> は、共形的でない。<InlineMath math="X_u = (2, 0, 0)" />、<InlineMath math="X_v = (0, 1, 0)" /> で、<InlineMath math="|X_u \wedge X_v| = 2" /> なので、<InlineMath math="A(X) = 2\pi" /> で、<InlineMath math="\displaystyle E(X) = \tfrac12\displaystyle\int_D(4 + 1) = \dfrac{5\pi}{2}" /> である。<InlineMath math="A < E" /> で、等号は成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">一般に、エネルギーは面積以上です。</p>

            <ContentBox type="lemma" title="Lemma 3.3-1 (面積とエネルギーの比較)">
                <p><InlineMath math="X \in C^1(D, \mathbb{R}^N)" /> について、<InlineMath math="A(X) \le E(X)" /> である。等号は、<InlineMath math="X" /> が共形的であるときに限り成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各点で、<InlineMath math="|X_u \wedge X_v| \le |X_u||X_v| \le \tfrac12\bigl(|X_u|^2 + |X_v|^2\bigr)" /> である。1 つ目の不等式の等号は <InlineMath math="\langle X_u, X_v\rangle = 0" /> のとき、2 つ目の等号は <InlineMath math="|X_u| = |X_v|" /> のときに成り立つ。積分すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">エネルギーは、円板の、1 次分数変換（円板から円板への正則な全単射）で不変です。したがって、エネルギーを最小にする写像は、定義域の共形変換の分だけ不定になり、境界値に 3 点の条件を課して、この不定性を取り除きます。さらに、エネルギーの最小点は調和で、共形性も満たすことが示されます。そのために、調和かつ共形的な写像が極小曲面を与えることを、まず確かめます。</p>

            <ContentBox type="lemma" title="Lemma 3.3-2 (共形的調和写像は極小曲面)">
                <p><InlineMath math="X: D \to \mathbb{R}^N" /> が、共形的で、<InlineMath math="|X_u|^2 = |X_v|^2 = \lambda^2 > 0" /> とする。このとき、像の曲面の平均曲率ベクトルを <InlineMath math="\vec{H}" /> とすると、次が成り立つ。</p>
                <BlockMath math="X_{uu} + X_{vv} = 2\lambda^2\vec{H}" />
                <p>特に、<InlineMath math="X" /> が調和（<InlineMath math="X_{uu} + X_{vv} = 0" />）ならば、<InlineMath math="\vec{H} = 0" /> で、像は極小曲面である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>共形性の条件 <InlineMath math="|X_u|^2 = |X_v|^2" /> を <InlineMath math="u" /> で微分すると、<InlineMath math="\langle X_u, X_{uu}\rangle = \langle X_v, X_{uv}\rangle" /> を得る。<InlineMath math="\langle X_u, X_v\rangle = 0" /> を <InlineMath math="v" /> で微分すると、<InlineMath math="\langle X_{uv}, X_v\rangle + \langle X_u, X_{vv}\rangle = 0" /> を得る。したがって、<InlineMath math="\langle X_u, X_{uu} + X_{vv}\rangle = \langle X_v, X_{uv}\rangle - \langle X_{uv}, X_v\rangle = 0" /> である。<InlineMath math="X_v" /> との内積も同様に <InlineMath math="0" /> なので、<InlineMath math="X_{uu} + X_{vv}" /> は、曲面に直交する（法成分だけをもつ）。法ベクトル <InlineMath math="\nu" /> との内積は、第二基本形式の成分の和 <InlineMath math="h_{uu} + h_{vv}" /> で、計量が <InlineMath math="\lambda^2\delta_{ij}" /> なので、<InlineMath math="2\vec{H}" />（トレース）の法成分は <InlineMath math="(h_{uu} + h_{vv})/\lambda^2" /> である。したがって、<InlineMath math="X_{uu} + X_{vv} = 2\lambda^2\vec{H}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">簡単な例で、公式を確認します。</p>

            <ContentBox type="example" title="Example 3.3-2 (単位円板と半球面)">
                <p>円板の恒等写像 <InlineMath math="X(u, v) = (u, v, 0)" /> は、共形的で調和なので、Lemma 3.3-2 により、平面は極小である（<InlineMath math="\vec{H} = 0" />）。</p>
                <p>一方、ステレオ射影の逆写像 <InlineMath math="X(u, v) = \dfrac{1}{1 + u^2 + v^2}\bigl(2u,\ 2v,\ 1 - u^2 - v^2\bigr)" /> は、単位球面を共形的に表すが、調和ではない。原点の近くで、第 3 成分は <InlineMath math="\dfrac{1 - r^2}{1 + r^2} = 1 - 2r^2 + O(r^4)" />（<InlineMath math="r^2 = u^2 + v^2" />）で、<InlineMath math="\Delta(-2r^2) = -8" /> なので、原点で <InlineMath math="X_{uu} + X_{vv} = (0, 0, -8)" /> である。一方、<InlineMath math="\lambda = |X_u(0)| = 2" /> で、単位球面の平均曲率ベクトルは <InlineMath math="\vec{H} = -X" />（原点では <InlineMath math="-e_3" />）なので、<InlineMath math="2\lambda^2\vec{H} = 2 \cdot 4 \cdot (-e_3) = (0, 0, -8)" /> となり、Lemma 3.3-2 の等式が確かめられる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ダグラス＝ラドーの定理</h2>

            <p className="leading-relaxed">プラトー問題を、円板型の曲面に対して解きます。ヨルダン曲線 <InlineMath math="\Gamma \subset \mathbb{R}^N" /> に対し、円板と同相な曲面で、<InlineMath math="\Gamma" /> を境界とするものの集まりを考えます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (ダグラス＝ラドーの定理)">
                <p><InlineMath math="\Gamma \subset \mathbb{R}^N" /> を、長さが有限のヨルダン曲線（自己交差のない閉曲線）とする。このとき、<InlineMath math="X \in C^\infty(D, \mathbb{R}^N) \cap C^0(\overline{D}, \mathbb{R}^N)" /> で、次を満たすものが存在する。</p>
                <p>(1) <InlineMath math="X|_{\partial D}" /> は、<InlineMath math="\partial D" /> から <InlineMath math="\Gamma" /> への、単調な連続全射である。</p>
                <p>(2) <InlineMath math="X" /> は、調和（<InlineMath math="X_{uu} + X_{vv} = 0" />）かつ共形的である。</p>
                <p>(3) <InlineMath math="A(X)" /> は、<InlineMath math="\Gamma" /> を境界とする円板型の曲面（(1) を満たす <InlineMath math="C^1" /> 級の写像）の面積の最小値に等しい。</p>
                <p>とくに、<InlineMath math="X" /> の像は、（分岐点を除いて）極小曲面である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="\mathcal{C}(\Gamma)" /> を、<InlineMath math="H^1(D, \mathbb{R}^N) \cap C^0(\overline{D})" /> に属し、境界が <InlineMath math="\Gamma" /> への単調なパラメータ表示となる写像 <InlineMath math="X" /> の集合とする。</p>
                <p>(ステップ 1: エネルギー最小化) <InlineMath math="\displaystyle \inf_{\mathcal{C}(\Gamma)}E < \infty" /> を示す。<InlineMath math="\Gamma" /> の長さが有限なので、<InlineMath math="\Gamma" /> を境界とする円板型曲面が存在する。円板の 1 次分数変換は、エネルギーを変えないので、境界の 3 点 <InlineMath math="X(1), X(e^{2\pi i/3}), X(e^{4\pi i/3})" /> が、<InlineMath math="\Gamma" /> 上の固定した 3 点に写る、という条件を課して最小化列 <InlineMath math="X_m" /> をとる。<InlineMath math="E(X_m)" /> は有界で、ディリクレ原理により、各 <InlineMath math="X_m" /> を、境界値 <InlineMath math="X_m|_{\partial D}" /> の調和拡張で置き換えてよい。</p>
                <p>(ステップ 2: コンパクト性) クーラン＝ルベーグの補題（円板の境界の近くの短い弧の像は、エネルギーが小さい円周上で、短くなる）と、3 点の条件から、境界値 <InlineMath math="X_m|_{\partial D}" /> は同程度連続になる。アスコリ＝アルツェラの定理で、境界値が一様収束する部分列を得て、調和拡張の最大値原理から、<InlineMath math="X_m" /> は <InlineMath math="\overline{D}" /> で一様収束する。エネルギーの下半連続性から、極限 <InlineMath math="X" /> は最小点で、調和である（変分の第一変分で <InlineMath math="\Delta X = 0" /> が弱い意味で成り立ち、ワイルの補題で滑らかになる）。</p>
                <p>(ステップ 3: 共形性) <InlineMath math="X" /> が最小点なので、定義域の変換 <InlineMath math="X \circ \Phi_t" />（<InlineMath math="\Phi_t" /> は円板の自己微分同相写像）に対し、<InlineMath math="\frac{d}{dt}E(X \circ \Phi_t)|_{t=0} = 0" /> が成り立つ。この条件を、<InlineMath math="z = u + iv" /> とホップ微分 <InlineMath math="\Phi(z) = \langle X_z, X_z\rangle = \tfrac14\bigl(|X_u|^2 - |X_v|^2 - 2i\langle X_u, X_v\rangle\bigr)" /> で書く。<InlineMath math="X" /> は調和なので、<InlineMath math="\partial_{\bar z}\Phi = 2\langle X_{z\bar z}, X_z\rangle = 0" /> で、<InlineMath math="\Phi" /> は正則である。さらに、境界を動かす変分から、<InlineMath math="\partial D" /> 上で <InlineMath math="z^2\Phi(z)" /> が実数となる。正則関数 <InlineMath math="z^2\Phi" /> の虚部が境界で <InlineMath math="0" /> なので、虚部は調和関数として <InlineMath math="D" /> で <InlineMath math="0" /> で、<InlineMath math="z^2\Phi" /> は定数である。<InlineMath math="z = 0" /> で <InlineMath math="0" /> なので、<InlineMath math="\Phi \equiv 0" /> で、<InlineMath math="X" /> は共形的である。</p>
                <p>(ステップ 4: 面積の最小性) Lemma 3.3-1 により、任意の <InlineMath math="Y \in \mathcal{C}(\Gamma)" /> に対し <InlineMath math="A(Y) \le E(Y)" /> で、共形的な <InlineMath math="X" /> では <InlineMath math="A(X) = E(X)" /> である。一方、<InlineMath math="\inf A = \inf E" />（任意の曲面は、共形的に再パラメータ付けできる、というモリーの定理による）なので、<InlineMath math="A(X) = E(X) = \inf E = \inf A" /> である。調和かつ共形的なので、Lemma 3.3-2 により、<InlineMath math="X" /> の像は（<InlineMath math="\lambda = 0" /> の分岐点を除いて）極小曲面である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も簡単な場合として、平面内の円周に対する解を求めます。</p>

            <ContentBox type="example" title="Example 3.3-3 (平面の円周)">
                <p><InlineMath math="\Gamma" /> を、<InlineMath math="\mathbb{R}^2 \subset \mathbb{R}^3" /> の単位円周とする。恒等写像 <InlineMath math="X(u, v) = (u, v, 0)" /> は、Theorem 3.3-1 の (1)、(2) を満たし、<InlineMath math="A(X) = \pi" /> である。実際に、これが最小であることは、直接示せる。円板型の曲面 <InlineMath math="Y" /> を、平面 <InlineMath math="\mathbb{R}^2" /> に射影した曲面 <InlineMath math="Y'" /> は、境界が単位円周で、面積が <InlineMath math="A(Y') \le A(Y)" /> である（射影で面積は増えない）。射影した曲面は、境界が単位円周を 1 回まわる（巻き数が <InlineMath math="1" /> である）ので、単位円板を覆い、<InlineMath math="A(Y') \ge \pi" /> である。したがって、<InlineMath math="A(Y) \ge \pi" /> で、平面の円板が最小である。たとえば、同じ境界をもつ上半球面の面積は、<InlineMath math="2\pi > \pi" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">円板型でない曲面では、プラトー問題の解の構造は、より複雑になります。2 つの平行な同軸の円を縁とする膜で、そのことを見ましょう。</p>

            <ContentBox type="example" title="Example 3.3-4 (2 つの円を縁とする曲面)">
                <p>半径 <InlineMath math="1" /> の 2 つの円を、軸を共有して距離 <InlineMath math="d" /> だけ離して置く。2 つの円を縁とする回転面で、極小なものは、カテノイド <InlineMath math="r = a\cosh(z/a)" /> のうち、<InlineMath math="z = \pm d/2" /> で <InlineMath math="r = 1" /> となるもの、つまり <InlineMath math="a\cosh\bigl(d/(2a)\bigr) = 1" /> を満たすものである。この方程式は、<InlineMath math="d" /> が小さいときは 2 つの解をもち、<InlineMath math="d" /> が <InlineMath math="d_{\max}" /> を超えると解をもたない。数値計算で、<InlineMath math="d_{\max} = 1.3255" />（このとき <InlineMath math="a = 0.5524" />）である。</p>
                <p><InlineMath math="d = 1" /> では、2 つの解 <InlineMath math="a_1 = 0.8483" /> と <InlineMath math="a_2 = 0.2351" /> がある。カテノイドの面積は <InlineMath math="2\pi a\bigl(d/2 + a\sinh(d/2a)\cosh(d/2a)\bigr)" /> で、<InlineMath math="a_1" /> では <InlineMath math="5.992" />、<InlineMath math="a_2" /> では <InlineMath math="6.846" /> である。一方、2 枚の円板の面積は <InlineMath math="2\pi = 6.283" /> である。したがって、面積最小は <InlineMath math="a_1" /> のカテノイド（<InlineMath math="5.992" />）で、<InlineMath math="a_2" /> の細いカテノイドは、2 枚の円板より大きい。<InlineMath math="d" /> を <InlineMath math="d_{\max}" /> より大きくすると、膜は、1 つのカテノイドから、2 枚の円板に（不連続に）変わる。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>Example 3.3-4 の、<InlineMath math="d = 1" /> の 2 つの同軸の円（半径 <InlineMath math="1" />、<InlineMath math="z = \pm 0.5" />）を縁とするカテノイド。太い（<InlineMath math="a_1 = 0.8483" />、面積 <InlineMath math="5.992" />）曲面と、細い（<InlineMath math="a_2 = 0.2351" />、面積 <InlineMath math="6.846" />）曲面があり、2 枚の円板の面積は <InlineMath math="2\pi = 6.283" /> である。</>}>
                <FigCatenoidPair />
            </Figure>

            <p className="leading-relaxed">ダグラス＝ラドーの定理は、円板型の面積最小の曲面の存在を保証しますが、曲面が埋め込まれているか、分岐点がないか、は、定理からは分かりません。この点は、後の研究で解決されました。</p>

            <ContentBox type="remark" title="分岐点・埋め込み・高次元">
                <p>ダグラス＝ラドーの解 <InlineMath math="X" /> は、<InlineMath math="\lambda = 0" /> となる点（分岐点）をもちうる、はめ込みでない写像です。オッサーマン（1970）は、<InlineMath math="\mathbb{R}^3" /> では、面積最小の解は、内部に真の分岐点をもたないことを示し、ガリバー（1973）は、一般の <InlineMath math="\mathbb{R}^N" /> で内部の分岐点がないことを示しました。ミークス＝ヤウ（1982）は、<InlineMath math="\Gamma" /> が凸領域の境界にあるとき、解が埋め込まれていることを示しました。</p>
                <p>針金が滑らかなら、解は、境界まで滑らかです（ヒルデブラント、1969）。一方、一般次元の超曲面で、境界を与えられた面積最小の問題は、円板型という位相の制約をはずして、次の節で扱う幾何学的測度論で解きます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、パラメータ表示の不定性をエネルギーで取り除くことで、プラトー問題の一つの解法を見ました。次の節では、位相的な仮定なしに、面積最小の曲面を扱える枠組みへ進みます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円板上の写像 <InlineMath math="X" /> の面積 <InlineMath math="A(X)" /> とエネルギー <InlineMath math="E(X)" /> には、<InlineMath math="A(X) \le E(X)" /> があり、等号は共形的なときに限る。</li>
                    <li>共形的で調和な写像は、極小曲面を与える（<InlineMath math="X_{uu} + X_{vv} = 2\lambda^2\vec{H}" />）。</li>
                    <li>ダグラス＝ラドーの定理: ヨルダン曲線を境界とする円板型の面積最小曲面が、エネルギー最小化（3 点の条件、コンパクト性、ホップ微分による共形性）で得られる。</li>
                    <li>同軸の 2 つの円は、<InlineMath math="d < 1.3255" /> のとき 2 つのカテノイドを境界にもち、面積の小さい方が最小解である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
