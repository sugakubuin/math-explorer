import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function KleinProjectiveModel() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ポアンカレのモデルでは、直線が円弧になり、見た目がユークリッド幾何と大きく異なります。これに対し、クラインモデル（ベルトラミ・クラインモデル）では、直線が普通の線分（円の弦）として表されます。代わりに角が歪みますが、直線の見た目が単純になる利点があります。このモデルでは、距離が射影幾何の複比で定義され、双曲幾何が射影幾何の一部分として現れます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クラインモデル</h2>

            <p className="leading-relaxed">
                単位円板の内部を点の集合とし、その中の弦を直線とします。距離は、弦の両端点を使った複比で定めます。
            </p>

            <ContentBox type="definition" title="Definition 6.4-1 (クラインモデル（ベルトラミ・クラインモデル）)">
                <p>開単位円板 <InlineMath math="\mathbb{K}" /> を点の集合とし、その弦（両端点を除く）を直線とするモデルを<b>クラインモデル（Klein model）</b>という。弦 <InlineMath math="\ell" /> の端点を <InlineMath math="A, B" /> とするとき、<InlineMath math="\ell" /> 上の 2 点 <InlineMath math="P, Q" /> の距離を</p>
                <BlockMath math="d_K(P, Q) = \frac{1}{2}\left|\log (A, B; P, Q)\right|" />
                <p>と定める。ここで <InlineMath math="(A, B; P, Q)" /> は複比（Definition 5.1-1）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (原点からの距離)">
                <p>直径上で <InlineMath math="A = -1" />、<InlineMath math="B = 1" />、<InlineMath math="P = 0" />、<InlineMath math="Q = r" />（<InlineMath math="0 < r < 1" />）のとき、</p>
                <BlockMath math="(A, B; P, Q) = \frac{(0 + 1)(r - 1)}{(0 - 1)(r + 1)} = \frac{1 - r}{1 + r}" />
                <p>であるから、<InlineMath math="d_K(0, r) = \dfrac{1}{2}\log\dfrac{1 + r}{1 - r}" /> である。<InlineMath math="r = 1/2" /> では <InlineMath math="\dfrac{1}{2}\log 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                なお、<InlineMath math="A" /> と <InlineMath math="B" /> を入れ替えると複比は逆数になるので、<InlineMath math="d_K" /> は端点の順序によりません。円板モデルとクラインモデルは、次の写像で対応します。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (円板モデルとの対応)">
                <p>写像</p>
                <BlockMath math="\Phi : \mathbb{D} \to \mathbb{K}, \qquad \Phi(w) = \frac{2w}{1 + |w|^2}" />
                <p>は全単射で、円板モデルの測地線を弦に移し、原点からの距離を保つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|w| = r" /> のとき <InlineMath math="|\Phi(w)| = \dfrac{2r}{1 + r^2}" /> で、<InlineMath math="r \mapsto \dfrac{2r}{1 + r^2}" /> は <InlineMath math="[0, 1)" /> から <InlineMath math="[0, 1)" /> への増加する全単射である。<InlineMath math="\Phi" /> は偏角を変えないので、全単射である。</p>
                <p>単位円に直交する円は、中心を <InlineMath math="c" /> として <InlineMath math="|w|^2 - 2\mathrm{Re}(\bar{c}w) + 1 = 0" /> と書ける。この円上では <InlineMath math="2\mathrm{Re}(\bar{c}w) = 1 + |w|^2" /> なので</p>
                <BlockMath math="\mathrm{Re}\bigl(\bar{c}\,\Phi(w)\bigr) = \frac{2\mathrm{Re}(\bar{c}w)}{1 + |w|^2} = 1" />
                <p>となり、像は直線 <InlineMath math="\mathrm{Re}(\bar{c}x) = 1" /> に含まれる、すなわち弦である。直径は、偏角を保つので直径に移る。</p>
                <p>原点からの距離は、<InlineMath math="\rho = \dfrac{2r}{1 + r^2}" /> とおくと、<InlineMath math="\dfrac{1 + \rho}{1 - \rho} = \dfrac{(1 + r)^2}{(1 - r)^2}" /> より</p>
                <BlockMath math="d_K(0, \Phi(w)) = \frac{1}{2}\log\frac{1 + \rho}{1 - \rho} = \log\frac{1 + r}{1 - r} = d(0, w)" />
                <p>である（Example 6.4-1 と Proposition 6.3-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.4-2 (点の対応)">
                <p>円板の点 <InlineMath math="w = 1/2" /> は、クラインモデルでは <InlineMath math="\Phi(1/2) = \dfrac{1}{1 + 1/4} = \dfrac{4}{5}" /> である。<InlineMath math="d_K(0, 4/5) = \dfrac{1}{2}\log\dfrac{9/5}{1/5} = \log 3" /> で、<InlineMath math="d(0, 1/2) = \log 3" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影変換と距離</h2>

            <p className="leading-relaxed">
                クラインモデルの距離は複比で定義されているので、射影変換と相性がよいことが分かります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (クラインモデルの等長変換)">
                <p>単位円 <InlineMath math="x^2 + y^2 - z^2 = 0" /> を保つ射影変換は、<InlineMath math="\mathbb{K}" /> を <InlineMath math="\mathbb{K}" /> に移し、弦を弦に移し、距離 <InlineMath math="d_K" /> を保つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>射影変換の行列を <InlineMath math="M" />、<InlineMath math="J = \mathrm{diag}(1, 1, -1)" /> とする。単位円を保つとは、ある <InlineMath math="\lambda \neq 0" /> に対し <InlineMath math="M^{\mathsf{T}}JM = \lambda J" /> が成り立つことである。<InlineMath math="M^{\mathsf{T}}JM" /> は <InlineMath math="J" /> と合同なので、符号数は <InlineMath math="(2, 1)" /> であり、<InlineMath math="\lambda J" /> の符号数が <InlineMath math="(2, 1)" /> となるには <InlineMath math="\lambda > 0" /> でなければならない。</p>
                <p>すると <InlineMath math="(Mx)^{\mathsf{T}}J(Mx) = \lambda\,x^{\mathsf{T}}Jx" /> であり、内部 <InlineMath math="x^{\mathsf{T}}Jx < 0" /> は内部に移る。射影変換は直線を直線に移すから、弦は弦に移り、弦の端点（円周上の点）は、移った弦の端点に移る。射影変換は直線上の 4 点の複比を保つ（Theorem 5.1-1）ので、<InlineMath math="d_K" /> も保たれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                典型的な例として、平行移動に当たる射影変換を調べます。
            </p>

            <ContentBox type="example" title="Example 6.4-3 (平行移動の例)">
                <p>実数 <InlineMath math="t" /> に対し、</p>
                <BlockMath math="[x : y : z] \mapsto [x\cosh t + z\sinh t : y : x\sinh t + z\cosh t]" />
                <p>は、<InlineMath math="(x\cosh t + z\sinh t)^2 - (x\sinh t + z\cosh t)^2 = x^2 - z^2" /> より <InlineMath math="x^2 + y^2 - z^2" /> を保つ。原点 <InlineMath math="[0 : 0 : 1]" /> は <InlineMath math="[\sinh t : 0 : \cosh t]" />、すなわち点 <InlineMath math="(\tanh t, 0)" /> に移る。Example 6.4-1 から <InlineMath math="d_K(0, \tanh t) = \dfrac{1}{2}\log\dfrac{1 + \tanh t}{1 - \tanh t} = \dfrac{1}{2}\log e^{2t} = t" /> で、この射影変換は、原点を距離 <InlineMath math="t" /> だけ <InlineMath math="x" /> 軸方向に動かす。</p>
            </ContentBox>

            <p className="leading-relaxed">
                双曲幾何と射影幾何の関係について補足します。
            </p>

            <ContentBox type="remark" title="双曲的直交と極・極線">
                <p>クラインモデルでは、弦 <InlineMath math="\ell" /> と双曲的に直交する弦は、<InlineMath math="\ell" /> の単位円に関する極を通る直線上の弦です（§5.4 の極と極線）。したがって、直交する直線の作図も、定規だけでできます。このように、双曲幾何は、射影幾何の中で単位円（絶対形）を定め、その内部だけを考えたものと見ることができます。ユークリッド幾何や球面幾何も、射影幾何の中で適切な不変図形を決めたものとして捉えられます（§7.3）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クラインモデルでは、直線は弦で、距離は <InlineMath math="d_K = \dfrac{1}{2}|\log(A, B; P, Q)|" /> で定められる（Definition 6.4-1）。</li>
                    <li><InlineMath math="w \mapsto 2w/(1 + |w|^2)" /> は円板モデルの測地線を弦に移す（Proposition 6.4-1）。</li>
                    <li>単位円を保つ射影変換は、<InlineMath math="d_K" /> を保つ（Theorem 6.4-1）。</li>
                    <li>双曲的直交は、極と極線の関係で表される（Remark）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
