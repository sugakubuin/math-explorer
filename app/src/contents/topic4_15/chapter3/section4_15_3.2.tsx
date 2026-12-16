import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_3_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">誘導表現が定義できても、それがどの既約表現を含むかは、すぐには分かりません。ところが、誘導表現の中の成分を数える問題は、部分群の上の、はるかに小さい計算に置き換えることができます。これがフロベニウスの相互律です。表現論で最もよく使われる定理の1つです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相互律の証明</h2>

            <p className="leading-relaxed">前の節の普遍性を、写像の空間の同型として言い直します。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (フロベニウスの相互律)">
                <p><InlineMath math="H" /> の表現 <InlineMath math="W" /> と <InlineMath math="G" /> の表現 <InlineMath math="V" /> に対し、<InlineMath math="\Phi" /> を <InlineMath math="w \mapsto \Phi(f_w)" /> に移す写像は、ベクトル空間の同型</p>
                <BlockMath math="\mathrm{Hom}_G(\mathrm{Ind}\, W, V) \cong \mathrm{Hom}_H(W, \mathrm{Res}\, V)" />
                <p className="mt-2">を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w \mapsto f_w" /> は Proposition 3.1-1 (3) により <InlineMath math="H" />-準同型だから、<InlineMath math="w \mapsto \Phi(f_w)" /> は <InlineMath math="H" />-準同型である。この対応は線形であり、Theorem 3.1-1 が逆の対応を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">左辺を直接計算するには、大きな群の表現どうしを比べる必要があります。右辺は、小さな部分群の上の計算です。前に作った誘導表現で、この置き換えを試します。</p>

            <ContentBox type="example" title="Example 3.2-1 (巡回部分群との相互律)">
                <p><InlineMath math="W" /> を <InlineMath math="C_3" /> に制限すると、表現 <InlineMath math="r \mapsto \omega" /> がちょうど1回現れる。相互律により、<InlineMath math="\mathrm{Ind}(r \mapsto \omega)" /> から <InlineMath math="W" /> への <InlineMath math="G" />-準同型の空間は1次元である。これは Example 3.1-3 の同型と合っている。</p>
            </ContentBox>

            <p className="leading-relaxed">指標の言葉に直すと、次の形になります。実際の計算には、この形を使います。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (指標の相互律)">
                <p><InlineMath math="\psi" /> を <InlineMath math="H" /> の表現の指標、<InlineMath math="\chi" /> を <InlineMath math="G" /> の表現の指標とし、誘導表現の指標を <InlineMath math="\mathrm{Ind}\, \psi" /> と書くと、次が成り立つ。</p>
                <BlockMath math="\langle \mathrm{Ind}\, \psi, \chi \rangle_G = \langle \psi, \mathrm{Res}\, \chi \rangle_H" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.2-1 (1) により、両辺はそれぞれ Theorem 3.2-1 の両辺の次元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">添字の <InlineMath math="G" />、<InlineMath math="H" /> は、どの群の上の平均かを表します。左辺は大きな群の上の内積、右辺は小さな群の上の内積です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相互律の応用</h2>

            <p className="leading-relaxed">逆向きの写像、つまり <InlineMath math="G" /> の表現から誘導表現への写像についても、同じような関係があります。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (逆向きの随伴)">
                <p><InlineMath math="V" /> を <InlineMath math="G" /> の表現、<InlineMath math="W" /> を <InlineMath math="H" /> の表現とすると、次が成り立つ。</p>
                <BlockMath math="\mathrm{Hom}_G(V, \mathrm{Ind}\, W) \cong \mathrm{Hom}_H(\mathrm{Res}\, V, W)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H" />-準同型 <InlineMath math="\psi : V \to W" /> に対し、<InlineMath math="\Psi(v)(x) = \psi(xv)" /> と定める。<InlineMath math="\Psi(v)(hx) = h \Psi(v)(x)" /> だから <InlineMath math="\Psi(v) \in \mathrm{Ind}\, W" /> であり、<InlineMath math="\Psi(gv) = g \Psi(v)" /> も定義から分かる。逆の対応は <InlineMath math="\Psi \mapsto (v \mapsto \Psi(v)(e))" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つの随伴を合わせると、誘導表現への写像も、誘導表現からの写像も、部分群の上で調べられることになります。最も基本的な場合で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (自明表現の場合)">
                <p><InlineMath math="W" /> を <InlineMath math="H" /> の自明表現とすると、<InlineMath math="\mathrm{Ind}\, W" /> は剰余類の置換表現である。<InlineMath math="V" /> を自明表現とすれば、右辺は1次元だから、置換表現の中の不変元は1次元である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、テンソル積と誘導の関係を示します。これは後で、誘導指標の全体がイデアルになることを示すのに使います。</p>

            <p className="leading-relaxed">ここで使った写像は、相互律の対応を具体的な式で書いたものです。値を取り出す操作と、群の元で平行移動する操作が、互いに逆になっています。</p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (射影公式)">
                <p><InlineMath math="W" /> を <InlineMath math="H" /> の表現、<InlineMath math="V" /> を <InlineMath math="G" /> の表現とすると、次が成り立つ。</p>
                <BlockMath math="\mathrm{Ind}(W \otimes \mathrm{Res}\, V) \cong (\mathrm{Ind}\, W) \otimes V" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H" />-準同型 <InlineMath math="w \otimes v \mapsto f_w \otimes v" /> を普遍性で延長し、<InlineMath math="G" />-準同型を得る。右辺は <InlineMath math="t_i f_w \otimes v" /> で張られ、<InlineMath math="t_i (f_w \otimes t_i^{-1} v)" /> はこの形だから全射である。両辺の次元はともに <InlineMath math="[G : H] \dim W \dim V" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">相互律を使うと、可換な部分群の存在だけから、既約表現の次数が抑えられます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-3 (可換部分群と次数)">
                <p><InlineMath math="A" /> が <InlineMath math="G" /> の可換部分群ならば、<InlineMath math="G" /> の既約表現の次数は <InlineMath math="[G : A]" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V" /> を既約表現とする。<InlineMath math="\mathrm{Res}\, V" /> は 1 次の表現 <InlineMath math="\lambda" /> を含む（Corollary 1.2-1）。相互律により <InlineMath math="\mathrm{Hom}_G(\mathrm{Ind}\, \lambda, V) \neq 0" /> であり、<InlineMath math="0" /> でない準同型は、<InlineMath math="V" /> が既約だから全射である。よって <InlineMath math="\dim V \leq \dim \mathrm{Ind}\, \lambda = [G : A]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この評価は、群の表示や元の個数を詳しく調べなくても使えます。大きな可換部分群をもつ群ほど、既約表現は小さくなります。</p>

            <ContentBox type="example" title="Example 3.2-3 (二面体群の既約表現)">
                <p>二面体群 <InlineMath math="D_n" /> は指数 <InlineMath math="2" /> の巡回部分群をもつので、既約表現の次数は <InlineMath math="2" /> 以下である。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、相互律は、部分群の情報から全体の群の表現を制約する道具になります。次の節では、誘導表現の指標を直接計算する公式を導きます。</p>

            <ContentBox type="remark" title="随伴という見方">
                <p>2つの同型は、誘導が制限の左随伴でもあり右随伴でもあることを述べています。有限群では、この2つの随伴が同じ関手で与えられます。無限群では、左随伴と右随伴は一般に異なる構成になります。</p>
            </ContentBox>

            <p className="leading-relaxed">相互律の利点は、誘導表現を実際に作らなくても、その分解が分かることです。大きな群の指標表を作るとき、部分群の指標表を知っていれば、誘導指標の各成分の重複度は、部分群の上の内積の計算だけで決まります。表にして眺めると、制限の重複度の行列を転置したものが、誘導の重複度の行列になっています。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{Hom}_G(\mathrm{Ind}\, W, V) \cong \mathrm{Hom}_H(W, \mathrm{Res}\, V)" /> が成り立つ（Theorem 3.2-1）。</li>
                    <li>指標では、誘導と制限は内積に関して随伴である。</li>
                    <li>射影公式により、誘導はテンソル積と両立する。</li>
                    <li>可換部分群の指数は、既約表現の次数の上界になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
