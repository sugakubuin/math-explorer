import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function PoincareBendixsonTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                平衡点のほかに、解が長時間後に近づく代表的な対象は周期軌道です。平面の自律系では、解の振る舞いはきわめて制限されていて、有界な領域に閉じ込められた解は平衡点か周期軌道に近づきます。この節では、その主張であるポアンカレ＝ベンディクソンの定理と、逆に周期軌道が存在しないことを示す判定法を学びます。以下、<InlineMath math="f" /> は <InlineMath math="C^1" /> 級とし、<InlineMath math="x(t)" /> は <InlineMath math="x(0) = x_0" /> の解を表します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">太鼓の振動や心拍のように、一定の周期で繰り返す現象は、微分方程式では閉じた軌道として現れます。そうした軌道がいつ存在するかを調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の主張と適用条件</h2>

            <p className="leading-relaxed">
                解が「最終的にどこに集まるか」を表す集合を定義します。
            </p>

            <ContentBox type="definition" title={<span>Definition 3.4-1 (<InlineMath math="\omega" /> 極限集合・周期軌道・リミットサイクル)</span>}>
                <p>解 <InlineMath math="x(t)" /> がすべての <InlineMath math="t \ge 0" /> で存在するとき、ある数列 <InlineMath math="t_k \to \infty" /> で <InlineMath math="x(t_k) \to y" /> となる点 <InlineMath math="y" /> 全体を、<InlineMath math="x_0" /> の <b><InlineMath math="\omega" /> 極限集合</b>といい <InlineMath math="\omega(x_0)" /> と書く。平衡点でない解で、ある <InlineMath math="T > 0" /> について <InlineMath math="x(t + T) = x(t)" /> となるものの軌道を<b>周期軌道</b>という。近くに他の周期軌道がない（孤立した）周期軌道を<b>リミットサイクル</b>（極限周期軌道）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (単位円のリミットサイクル)">
                <p>極座標で <InlineMath math="r' = r(1 - r^2)" />、<InlineMath math="\theta' = 1" /> となる系を考える。<InlineMath math="r = 1" /> は周期 <InlineMath math="2\pi" /> の周期軌道である。<InlineMath math="0 < r < 1" /> では <InlineMath math="r' > 0" />、<InlineMath math="r > 1" /> では <InlineMath math="r' < 0" /> なので、原点以外から出た解は <InlineMath math="r(t) \to 1" /> を満たしながら回転し続ける。よって原点以外の点の <InlineMath math="\omega" /> 極限集合は単位円全体である。単位円の近くに他の周期軌道はないので、単位円はリミットサイクルである。原点の <InlineMath math="\omega" /> 極限集合は <InlineMath math="\{0\}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>単位円のリミットサイクル。<InlineMath math="r_0=0.2" />（青）と <InlineMath math="r_0=1.8" />（赤）から出た解は、どちらも単位円に巻きつく。</>}>
                <Fig3_4_1 />
            </Figure>

            <p className="leading-relaxed">
                <InlineMath math="\omega" /> 極限集合の性質を調べるために、解が初期値に連続的に依存することを使います。
            </p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (解の初期値への連続依存性)">
                <p><InlineMath math="f" /> が <InlineMath math="|f(x) - f(y)| \le L|x - y|" /> を満たす（リプシッツ連続）とき、<InlineMath math="x' = f(x)" /> の 2 つの解について</p>
                <BlockMath math="|x(t) - y(t)| \le |x(0) - y(0)|\,e^{Lt} \qquad (t \ge 0)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積分形 <InlineMath math="\displaystyle x(t) = x(0) + \int_0^tf(x(s))\,ds" /> から、<InlineMath math="u(t) = |x(t) - y(t)|" />、<InlineMath math="u_0 = u(0)" /> とおくと <InlineMath math="\displaystyle u(t) \le u_0 + L\int_0^tu(s)\,ds" /> である。<InlineMath math="\displaystyle \phi(t) = \int_0^tu(s)\,ds" /> とおくと <InlineMath math="\phi' = u \le u_0 + L\phi" /> なので</p>
                <BlockMath math="(e^{-Lt}\phi)' = e^{-Lt}(\phi' - L\phi) \le u_0e^{-Lt}" />
                <p>である。<InlineMath math="0" /> から <InlineMath math="t" /> まで積分すると <InlineMath math="e^{-Lt}\phi(t) \le u_0(1 - e^{-Lt})/L" />、すなわち <InlineMath math="L\phi(t) \le u_0(e^{Lt} - 1)" /> である。よって <InlineMath math="u(t) \le u_0 + L\phi(t) \le u_0e^{Lt}" /> である（グロンウォールの不等式）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="f" /> が <InlineMath math="C^1" /> 級なら、コンパクト集合の上ではリプシッツ連続なので、この評価は有界な時間区間で、解がコンパクト集合に留まる限り使えます。これを用いて、<InlineMath math="\omega" /> 極限集合の基本性質を示します。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 3.4-1 (<InlineMath math="\omega" /> 極限集合の性質)</span>}>
                <p>解 <InlineMath math="x(t)" />（<InlineMath math="t \ge 0" />）がコンパクト集合 <InlineMath math="K" /> に留まるとする。このとき <InlineMath math="\omega(x_0)" /> は空でないコンパクト集合で、不変（<InlineMath math="y \in \omega(x_0)" /> から出た解はすべての <InlineMath math="t \in \mathbb{R}" /> で存在し、<InlineMath math="\omega(x_0)" /> に留まる）であり、<InlineMath math="\mathrm{dist}(x(t), \omega(x_0)) \to 0" />（<InlineMath math="t \to \infty" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>空でない：点列 <InlineMath math="x(k)" />（<InlineMath math="k = 1, 2, \ldots" />）は <InlineMath math="K" /> にあるので、ボルツァーノ＝ワイエルシュトラスの定理から収束部分列を持ち、その極限は <InlineMath math="\omega(x_0)" /> の点である。</p>
                <p>コンパクト：<InlineMath math="\displaystyle \omega(x_0) = \bigcap_{T\ge 0}\overline{\{x(t) : t \ge T\}}" /> は閉集合の共通部分なので閉集合であり、<InlineMath math="K" /> に含まれるので有界である。</p>
                <p>不変：<InlineMath math="y \in \omega(x_0)" />、<InlineMath math="x(t_k) \to y" /> とし、<InlineMath math="y" /> から出た解 <InlineMath math="\varphi(s)" /> が存在する <InlineMath math="s" /> を固定する。Lemma 3.4-1 から <InlineMath math="x(t_k + s) \to \varphi(s)" /> であり、<InlineMath math="t_k + s \to \infty" /> なので <InlineMath math="\varphi(s) \in \omega(x_0)" /> である。<InlineMath math="\varphi" /> はコンパクト集合 <InlineMath math="\omega(x_0)" /> に留まるので有限時間で発散せず、すべての <InlineMath math="s \in \mathbb{R}" /> で存在する。</p>
                <p>収束：もし <InlineMath math="\mathrm{dist}(x(t), \omega(x_0)) \not\to 0" /> なら、<InlineMath math="\eta > 0" /> と <InlineMath math="t_k \to \infty" /> で距離が <InlineMath math="\eta" /> 以上となるものがある。その部分列の極限は <InlineMath math="\omega(x_0)" /> の点なので矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                平面では、<InlineMath math="\omega" /> 極限集合が平衡点を含まなければ、それは周期軌道しかありえません。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (ポアンカレ＝ベンディクソンの定理)">
                <p><InlineMath math="n = 2" /> とする。<InlineMath math="K \subset \mathbb{R}^2" /> が正に不変なコンパクト集合（<InlineMath math="K" /> から出た解は <InlineMath math="t \ge 0" /> で <InlineMath math="K" /> に留まる）で、平衡点を含まないとする。このとき任意の <InlineMath math="x_0 \in K" /> について <InlineMath math="\omega(x_0)" /> は周期軌道であり、特に <InlineMath math="K" /> は周期軌道を含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>主要な段階を示す。平衡点でない点 <InlineMath math="z" /> を通り、<InlineMath math="f" /> と平行でない短い線分 <InlineMath math="\Sigma" /> を横断線分という。<InlineMath math="f" /> の連続性から、<InlineMath math="\Sigma" /> 上では解はすべて同じ向きに <InlineMath math="\Sigma" /> を横切り、<InlineMath math="z" /> の近くを通る解は <InlineMath math="z" /> の近くで <InlineMath math="\Sigma" /> を横切る。</p>
                <p><b>段階 1（単調性）</b> 解が <InlineMath math="\Sigma" /> と時刻 <InlineMath math="t_1 < t_2 < t_3" /> に交わるなら、交点は <InlineMath math="\Sigma" /> 上でこの順に単調に並ぶ。実際、<InlineMath math="x(t_1)" /> から <InlineMath math="x(t_2)" /> までの軌道の弧と、<InlineMath math="\Sigma" /> の 2 点を結ぶ部分をつなぐと閉じたジョルダン曲線ができ、ジョルダン曲線定理から平面は内部と外部に分かれる。解は <InlineMath math="\Sigma" /> の部分を一方向にしか横切れず、軌道の弧とは交われない（解の一意性）ので、<InlineMath math="t_2" /> 以後の解は一方の側から戻れず、次の交点は <InlineMath math="x(t_2)" /> より先にある。</p>
                <p><b>段階 2</b> <InlineMath math="\omega(x_0)" /> と <InlineMath math="\Sigma" /> の交わりは高々 1 点である。2 点 <InlineMath math="y_1 \neq y_2" /> があれば、解は <InlineMath math="y_1" /> の近くと <InlineMath math="y_2" /> の近くで交互に <InlineMath math="\Sigma" /> と交わることになり、段階 1 の単調性に反する。</p>
                <p><b>段階 3</b> <InlineMath math="y \in \omega(x_0)" /> をとる（Proposition 3.4-1）。<InlineMath math="\omega(x_0)" /> は不変で閉なので <InlineMath math="\omega(y) \subset \omega(x_0)" /> であり、<InlineMath math="z \in \omega(y)" /> をとれる。<InlineMath math="z" /> は平衡点でないので、横断線分 <InlineMath math="\Sigma" /> をとれる。<InlineMath math="y" /> の解は <InlineMath math="z" /> の近くを繰り返し通るので <InlineMath math="\Sigma" /> と何度も交わるが、その交点はすべて <InlineMath math="\omega(x_0) \cap \Sigma" /> にあり、段階 2 から同じ 1 点である。よって <InlineMath math="y" /> の解は同じ点に戻り、周期解である。その軌道を <InlineMath math="\Gamma" /> とする。</p>
                <p><b>段階 4</b> <InlineMath math="\Gamma" /> 上の点を通る横断線分を使うと、<InlineMath math="x_0" /> の解は段階 1 の単調性によって <InlineMath math="\Gamma" /> にらせん状に近づき、<InlineMath math="\omega(x_0) = \Gamma" /> となる（細部は省略する）。<InlineMath math="K" /> は閉で正に不変なので <InlineMath math="\Gamma \subset K" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定理を使うには、平衡点を含まない正に不変な領域を見つけます。典型的には、内側の境界で解が外向きに、外側の境界で内向きに進む円環を探します。
            </p>

            <ContentBox type="example" title="Example 3.4-2 (円環による周期軌道の存在)">
                <p><InlineMath math="x_1' = x_1 - x_2 - x_1^3" />、<InlineMath math="x_2' = x_1 + x_2 - x_2^3" /> を考える。極座標で計算すると</p>
                <BlockMath math="\begin{aligned} rr' &= x_1x_1' + x_2x_2' = r^2 - (x_1^4 + x_2^4), \\ \theta' &= 1 + \frac{x_1x_2(x_1^2 - x_2^2)}{r^2} = 1 + \frac{r^2\sin 4\theta}{4} \end{aligned}" />
                <p>である。<InlineMath math="x_1^4 + x_2^4 = r^4(\cos^4\theta + \sin^4\theta)" /> は <InlineMath math="r^4/2" /> 以上 <InlineMath math="r^4" /> 以下なので</p>
                <BlockMath math="r^2 - r^4 \le rr' \le r^2 - \frac{r^4}{2}" />
                <p>である。<InlineMath math="r = 1/2" /> では <InlineMath math="rr' \ge 1/4 - 1/16 > 0" />、<InlineMath math="r = 1.9" /> では <InlineMath math="rr' \le 3.61 - 6.52 < 0" /> なので、円環 <InlineMath math="K = \{1/2 \le r \le 1.9\}" /> は正に不変である。また <InlineMath math="K" /> では <InlineMath math="\theta' \ge 1 - 1.9^2/4 > 0" /> なので、平衡点はない。Theorem 3.4-1 から、<InlineMath math="K" /> に周期軌道が存在する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">存在を示す方法と同じくらい、存在しないことを示す方法も役に立ちます。周期解がないとわかれば、解の行き先の候補が大きく絞られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">閉軌道の非存在条件</h2>

            <p className="leading-relaxed">
                逆に周期軌道が存在しないことは、グリーンの定理を使って示せます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (ベンディクソン＝デュラックの判定法)">
                <p><InlineMath math="D \subset \mathbb{R}^2" /> を単連結な領域とする。<InlineMath math="D" /> 上の <InlineMath math="C^1" /> 関数 <InlineMath math="g" /> で、<InlineMath math="\mathrm{div}(gf) = \partial_1(gf_1) + \partial_2(gf_2)" /> が <InlineMath math="D" /> で符号を変えず、どの開集合上でも恒等的に 0 ではないものがあれば、<InlineMath math="D" /> に含まれる周期軌道は存在しない。<InlineMath math="g = 1" /> の場合をベンディクソンの判定法という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D" /> 内に周期 <InlineMath math="T" /> の周期軌道 <InlineMath math="\Gamma" /> があるとする。<InlineMath math="\Gamma" /> は単純閉曲線であり、<InlineMath math="D" /> は単連結なので、<InlineMath math="\Gamma" /> の囲む領域 <InlineMath math="\Omega" /> は <InlineMath math="D" /> に含まれる。グリーンの定理から</p>
                <BlockMath math="\iint_\Omega\mathrm{div}(gf)\,dx_1dx_2 = \oint_\Gamma g(f_1\,dx_2 - f_2\,dx_1)" />
                <p>である。<InlineMath math="\Gamma" /> 上では <InlineMath math="dx_1 = f_1\,dt" />、<InlineMath math="dx_2 = f_2\,dt" /> なので、右辺は <InlineMath math="\displaystyle \int_0^Tg(f_1f_2 - f_2f_1)\,dt = 0" /> である。一方、左辺は仮定から 0 でない。これは矛盾である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                発散がそのまま判定に使える例と、補助関数 <InlineMath math="g" /> が必要な例を見ます。
            </p>

            <ContentBox type="example" title="Example 3.4-3 (非線形減衰のある振動子)">
                <p><InlineMath math="x_1' = x_2" />、<InlineMath math="x_2' = -x_1 - x_2^3" /> では</p>
                <BlockMath math="\mathrm{div}f = \frac{\partial x_2}{\partial x_1} + \frac{\partial(-x_1 - x_2^3)}{\partial x_2} = -3x_2^2" />
                <p>である。これは 0 以下で、<InlineMath math="x_2 = 0" /> の直線上でしか 0 にならないので、どの開集合上でも恒等的に 0 ではない。ベンディクソンの判定法から、平面全体に周期軌道は存在しない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-4 (競争系)">
                <p>2 種の競争系 <InlineMath math="x' = x(2 - x - y)" />、<InlineMath math="y' = y(3 - x - 2y)" /> を第 1 象限 <InlineMath math="D = \{x, y > 0\}" /> で考える。<InlineMath math="g = 1/(xy)" /> とすると <InlineMath math="gf = ((2 - x - y)/y,\ (3 - x - 2y)/x)" /> であり</p>
                <BlockMath math="\mathrm{div}(gf) = -\frac{1}{y} - \frac{2}{x} < 0" />
                <p>である。<InlineMath math="D" /> は単連結なので、Theorem 3.4-2 から第 1 象限に周期軌道は存在しない。<InlineMath math="g = 1" /> のままでは発散の符号が一定にならない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ポアンカレ＝ベンディクソンの定理は、平面に特有の結果です。
            </p>

            <ContentBox type="remark" title="2 次元の特殊性">
                <p>証明でジョルダン曲線定理を使ったように、この定理は平面の位相的な性質に依存しています。3 次元以上では軌道が閉曲線の内外を自由に行き来できるので、定理は成り立ちません。実際、ローレンツ系のように、有界な領域に留まりながら平衡点にも周期軌道にも近づかない複雑な解（カオス）が現れます（§3.6）。また、ファン・デル・ポール方程式 <InlineMath math="x'' - \mu(1 - x^2)x' + x = 0" />（<InlineMath math="\mu > 0" />）がただ一つのリミットサイクルを持つことなど、周期軌道の個数の問題は力学系理論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「ポアンカレ＝ベンディクソンの定理」を学びました。大切な点を次に整理します。続く §3.5 では「大域的安定性と応用」に進みます。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\omega" /> 極限集合は解が長時間後に集まる点の集合で、コンパクト集合に留まる解では空でなく、コンパクトかつ不変である。</li>
                    <li>平面で、平衡点を含まない正に不変なコンパクト集合は周期軌道を含む（ポアンカレ＝ベンディクソンの定理）。</li>
                    <li>適用には、境界で解が内向きに進む円環などを見つけ、内部に平衡点がないことを確かめる。</li>
                    <li><InlineMath math="\mathrm{div}(gf)" /> が単連結領域で符号を変えなければ、そこに周期軌道はない（ベンディクソン＝デュラックの判定法）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
