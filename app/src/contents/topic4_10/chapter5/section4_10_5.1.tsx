import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function DegreeAndHomotopyInvariance() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">同じ次元の閉多様体の間の写像が、何回「覆っている」かを表す整数が、写像度です。代数的トポロジーでは、基本類の像として写像度を定義しました。本節では、微分トポロジーの立場から、正則値の逆像の点を、符号つきで数えて、写像度を定義します。これは、前章の交差数の特別な場合であり、ホモトピー不変性も、そこから従います。さらに、向きを使わない法2の写像度も定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">写像度の定義</h2>

            <p className="leading-relaxed">以下、<InlineMath math="M, N" /> は、同じ次元 <InlineMath math="n" /> の、向き付けられた閉多様体とし、<InlineMath math="N" /> は連結とします。滑らかな写像 <InlineMath math="f : M \to N" /> の正則値 <InlineMath math="y" /> については、逆像 <InlineMath math="f^{-1}(y)" /> は、有限集合です（Proposition 1.1-2）。各点で、微分 <InlineMath math="df_x" /> が向きを保つか、反転するかで、符号を定めます。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (写像度)">
                <p><InlineMath math="y \in N" /> を <InlineMath math="f" /> の正則値とし、<InlineMath math="x \in f^{-1}(y)" /> に対し、<InlineMath math="df_x : T_xM \to T_yN" /> が向きを保つとき <InlineMath math="\varepsilon(x) = +1" />、反転するとき <InlineMath math="\varepsilon(x) = -1" /> とする。次の整数を、<InlineMath math="f" /> の<b>写像度</b>（degree）という。</p>
                <BlockMath math="\deg f = \sum_{x \in f^{-1}(y)} \varepsilon(x)" />
                <p>Theorem 5.1-1 により、この値は、正則値 <InlineMath math="y" /> のとり方によらない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (円周の冪写像)">
                <p><InlineMath math="f : S^1 \to S^1" />、<InlineMath math="f(z) = z^k" />（<InlineMath math="k \ne 0" />）は、すべての点が正則値で、各 <InlineMath math="y" /> の逆像は <InlineMath math="|k|" /> 個の点である。<InlineMath math="z = e^{i\theta}" /> のとき、<InlineMath math="f" /> は <InlineMath math="\theta \mapsto k\theta" /> なので、<InlineMath math="k > 0" /> なら向きを保ち、<InlineMath math="k < 0" /> なら反転する。したがって、<InlineMath math="\deg f = k" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>円周の冪写像の写像度。</>}>
                <Fig5_1_1 />
            </Figure>

            <p className="leading-relaxed">定義は、前章の交差数で書き直せます。これにより、正則値のとり方によらないことと、ホモトピー不変性が得られます。</p>

            <ContentBox type="lemma" title="Lemma 5.1-1 (連結多様体の等質性)">
                <p><InlineMath math="N" /> を連結な多様体とし、<InlineMath math="y, y' \in N" /> とする。このとき、<InlineMath math="N" /> の微分同相 <InlineMath math="\phi" /> で、<InlineMath math="\phi(y) = y'" /> かつ、恒等写像に滑らかにホモトピックなものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、座標球体 <InlineMath math="B \subset N" /> と、<InlineMath math="a, b \in B" /> について示す。<InlineMath math="B" /> を <InlineMath math="\mathbb{R}^n" /> の開球と同一視し、<InlineMath math="\beta" /> を、<InlineMath math="a, b" /> を結ぶ線分の近傍で <InlineMath math="1" />、<InlineMath math="B" /> の外で <InlineMath math="0" /> となる滑らかな関数とする。ベクトル場 <InlineMath math="\beta \cdot (b - a)" /> は、コンパクトな台をもち、その流れ <InlineMath math="\phi_t" /> は、<InlineMath math="\phi_1(a) = b" /> を満たす（線分上で、<InlineMath math="\phi_t(a) = a + t(b - a)" />）。<InlineMath math="\phi_t" /> は、恒等写像から出発する微分同相の族である。</p>
                <p>一般の <InlineMath math="y, y'" /> については、<InlineMath math="N" /> が連結なので、道で結べ、道を有限個の座標球体で覆える。各球体の中で上の微分同相をとり、合成すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、写像度の基本定理を示します。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (写像度の不変性)">
                <p>(1) <InlineMath math="\deg f" /> は、正則値 <InlineMath math="y" /> のとり方によらない。</p>
                <p>(2) <InlineMath math="f_0, f_1 : M \to N" /> が、滑らかにホモトピックならば、<InlineMath math="\deg f_0 = \deg f_1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z = \{y\}" />（点、<InlineMath math="n - n = 0" /> 次元の部分多様体で、正の向きをもつ）とおく。<InlineMath math="y" /> が正則値であることは、<InlineMath math="f \pitchfork Z" /> と同値で、各点での符号は、Definition 4.1-1 の符号に一致する。したがって、次が成り立つ。</p>
                <BlockMath math="\sum_{x \in f^{-1}(y)} \varepsilon(x) = I(f, \{y\})" />
                <p>(1) <InlineMath math="y, y'" /> を、2つの正則値とする。Lemma 5.1-1 の <InlineMath math="\phi" /> をとり、<InlineMath math="g = \phi \circ f" /> とおく。<InlineMath math="\phi" /> は、恒等写像に滑らかにホモトピックなので、向きを保ち、<InlineMath math="y'" /> は <InlineMath math="g" /> の正則値で、<InlineMath math="g^{-1}(y') = f^{-1}(y)" /> かつ符号も同じである。よって <InlineMath math="I(g, \{y'\}) = I(f, \{y\})" /> である。一方、<InlineMath math="g" /> は <InlineMath math="f" /> に滑らかにホモトピックなので、Theorem 4.1-2 より <InlineMath math="I(g, \{y'\}) = I(f, \{y'\})" /> である。以上から、<InlineMath math="I(f, \{y\}) = I(f, \{y'\})" /> を得る。</p>
                <p>(2) <InlineMath math="f_0, f_1" /> の臨界値の集合は、どちらも測度ゼロ（Theorem 1.2-1）なので、その和集合も測度ゼロで、<InlineMath math="N" /> 全体ではない。したがって、共通の正則値 <InlineMath math="y" /> が存在する。<InlineMath math="f_0 \pitchfork \{y\}" />、<InlineMath math="f_1 \pitchfork \{y\}" /> で、<InlineMath math="f_0, f_1" /> は滑らかにホモトピックなので、Theorem 4.1-2 より、<InlineMath math="I(f_0, \{y\}) = I(f_1, \{y\})" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">写像度の不変性を、具体例で使います。</p>

            <ContentBox type="example" title="Example 5.1-2 (定値写像と恒等写像)">
                <p>定値写像 <InlineMath math="c : M \to N" /> は、<InlineMath math="c" /> の像と異なる任意の点が正則値で、逆像は空集合である。したがって、<InlineMath math="\deg c = 0" /> である。恒等写像は、<InlineMath math="\deg \mathrm{id} = 1" /> である。したがって、定値写像と恒等写像は、ホモトピックでない（Theorem 5.1-1 (2)）。特に、コンパクトな多様体 <InlineMath math="M" /> は、可縮でない。</p>
            </ContentBox>

            <p className="leading-relaxed">写像度は、代数的トポロジーで定義した、基本類を使った写像度と一致します。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (2つの写像度の一致)">
                <p><InlineMath math="M, N" /> が連結ならば、滑らかな写像 <InlineMath math="f : M \to N" /> の Definition 5.1-1 の写像度は、4-9 代数的トポロジー の Definition 7.1-3 の写像度に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>正則値 <InlineMath math="y" /> と、<InlineMath math="f^{-1}(y) = \{x_1, \dots, x_m\}" /> をとる。各 <InlineMath math="x_i" /> の、互いに素な座標球体 <InlineMath math="B_i" /> を、<InlineMath math="f|_{B_i}" /> が微分同相になるようにとる。局所ホモロジー <InlineMath math="H_n(M | x_i) \to H_n(N | y)" /> は、<InlineMath math="f|_{B_i}" /> が向きを保つか反転するかに応じて、<InlineMath math="\pm 1" /> である。基本類 <InlineMath math="[M]" /> の像を、<InlineMath math="H_n(N) \to H_n(N | y)" /> で写して比べると、<InlineMath math="f_*[M]" /> の <InlineMath math="H_n(N | y)" /> での像は、<InlineMath math="\displaystyle \sum_i \varepsilon(x_i)" /> を、向きの生成元に掛けたものになる。これが <InlineMath math="d [N]" /> の像と等しいので、<InlineMath math="\displaystyle d = \sum_i \varepsilon(x_i)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">法2の写像度</h2>

            <p className="leading-relaxed">向きを使わずに、逆像の点の個数の偶奇だけを見ると、向き付けられない多様体にも適用できる、写像度が得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (法2の写像度)">
                <p><InlineMath math="M, N" /> を、同じ次元の閉多様体（向き付けられていなくてもよい）、<InlineMath math="N" /> を連結とし、<InlineMath math="f : M \to N" /> を滑らかな写像とする。<InlineMath math="y" /> を正則値とするとき、次の値は <InlineMath math="y" /> によらず、<InlineMath math="f" /> の滑らかなホモトピー類だけで決まる。</p>
                <BlockMath math="\deg_2 f = \#\, f^{-1}(y) \bmod 2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.1-1 と同じ構造で示す。Lemma 5.1-1 の微分同相の議論は、向きに無関係なので、そのまま使える。Lemma 4.1-2 に当たる主張は、次のようになる。<InlineMath math="W" /> を、<InlineMath math="n + 1" /> 次元のコンパクトな多様体、<InlineMath math="g : W \to N" /> を、<InlineMath math="g" /> と <InlineMath math="g|_{\partial W}" /> の両方の正則値 <InlineMath math="y" /> をもつ滑らかな写像とすると、<InlineMath math="g^{-1}(y)" /> は、コンパクトな1次元多様体で、その境界は <InlineMath math="(g|_{\partial W})^{-1}(y)" /> である。Theorem 4.1-1 により、境界点の個数は偶数なので、<InlineMath math="\#(g|_{\partial W})^{-1}(y) \equiv 0 \pmod 2" /> である。</p>
                <p><InlineMath math="W = M \times [0, 1]" /> と、滑らかなホモトピー <InlineMath math="F" /> に適用すると、<InlineMath math="\#f_0^{-1}(y) \equiv \#f_1^{-1}(y)" /> を得る（Lemma 4.1-1 により、<InlineMath math="F" /> に対しても <InlineMath math="y" /> を正則値にできる）。<InlineMath math="y" /> のとり方によらないことも、Lemma 5.1-1 から、同様に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">法2の写像度を、射影空間で計算します。</p>

            <ContentBox type="example" title="Example 5.1-3 (射影空間の法2の写像度)">
                <p>可逆な線形写像 <InlineMath math="A : \mathbb{R}^{n+1} \to \mathbb{R}^{n+1}" /> は、<InlineMath math="\bar{A} : \mathbb{R}P^n \to \mathbb{R}P^n" /> を誘導する。<InlineMath math="\bar{A}" /> は微分同相なので、すべての点が正則値で、逆像は1点であり、<InlineMath math="\deg_2 \bar{A} = 1" /> である。一方、<InlineMath math="\mathbb{R}P^2" /> は向き付けられないので、整数の写像度は定義されない。</p>
            </ContentBox>

            <p className="leading-relaxed">写像度は、合成と境界について、次の性質をもちます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (写像度の性質)">
                <p>(1) <InlineMath math="g : N \to P" /> も同じ次元の閉多様体の間の滑らかな写像ならば、<InlineMath math="\deg(g \circ f) = \deg g \cdot \deg f" /> が成り立つ。</p>
                <p>(2) <InlineMath math="W" /> を、<InlineMath math="n + 1" /> 次元の、向き付けられたコンパクトな多様体で、<InlineMath math="\partial W = M" /> とする。<InlineMath math="f : M \to N" /> が、滑らかな写像 <InlineMath math="F : W \to N" /> に拡張されるならば、<InlineMath math="\deg f = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="z \in P" /> を、<InlineMath math="g" /> と <InlineMath math="g \circ f" /> の正則値とする（Sard の定理により、そのような <InlineMath math="z" /> が存在する）。<InlineMath math="g^{-1}(z) = \{y_j\}" /> は、<InlineMath math="f" /> の正則値でもあるとしてよい。連鎖律 <InlineMath math="d(g \circ f)_x = dg_{f(x)} \circ df_x" /> から、符号は積になり、次を得る。</p>
                <BlockMath math="\deg(g \circ f) = \sum_j \varepsilon_g(y_j) \sum_{x \in f^{-1}(y_j)} \varepsilon_f(x) = \deg g \cdot \deg f" />
                <p>(2) <InlineMath math="y" /> を、<InlineMath math="F" /> と <InlineMath math="F|_{\partial W} = f" /> の正則値とする（Sard の定理）。Lemma 4.1-2 を、<InlineMath math="Z = \{y\}" /> に適用して、<InlineMath math="\deg f = I(f, \{y\}) = 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">境界での消滅を、球面の恒等写像に適用します。</p>

            <ContentBox type="example" title="Example 5.1-4 (球面の恒等写像は円板に拡張できない)">
                <p><InlineMath math="\mathrm{id} : S^{n-1} \to S^{n-1}" /> は、写像度 <InlineMath math="1" /> である。Proposition 5.1-2 (2) により、これは、<InlineMath math="D^n" /> 上の滑らかな写像 <InlineMath math="D^n \to S^{n-1}" /> には拡張できない。つまり、<InlineMath math="S^{n-1}" /> は、<InlineMath math="D^n" /> の（滑らかな）レトラクトではない。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、写像度の意味を確認します。</p>

            <ContentBox type="remark" title="写像度の意味と一般化">
                <p>写像度は、写像の位相的な「被覆の重なり」を測る、最も基本的な不変量です。Theorem 5.1-1 は、写像度が、ホモトピー類の不変量であることを述べ、次節では、これを使って、代数学の基本定理や毛玉の定理を、幾何的に証明します。向き付けられた場合の整数の写像度に対して、法2の写像度は、向き付けられない多様体や、向き付け可能性の議論を必要としない場面で有用です。たとえば、<InlineMath math="\mathbb{R}P^2" /> や、クラインの壺の間の写像に対しても、定義されます。なお、Proposition 5.1-1 の証明は概略のみで、局所ホモロジーの詳細は、4-9 代数的トポロジー の Section 7.1 を参照してください。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>写像度は、正則値の逆像を、向きの符号つきで数えた整数で、<InlineMath math="\deg f = I(f, \{y\})" /> である。正則値のとり方によらず、ホモトピー不変である。</li>
                    <li>滑らかな写像度は、基本類を使った写像度と一致し、合成について積、境界で消える性質をもつ。</li>
                    <li>法2の写像度は、逆像の点の個数の偶奇で、向き付けられない場合にも定義され、ホモトピー不変である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
