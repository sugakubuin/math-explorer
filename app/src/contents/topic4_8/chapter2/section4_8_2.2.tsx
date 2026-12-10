import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SharkovskyTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">区間の連続写像に、周期3の周期点が1つあれば、あらゆる周期の周期点が存在します。これは「周期3はカオスを意味する」という標語で知られる、シャルコフスキーの定理の特別な場合です。本節では、中間値の定理だけを使って、この定理を証明し、一般の定理の主張を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">区間の被覆と周期点の構成</h2>
            <p className="leading-relaxed">以下、<InlineMath math="f" /> は区間上の連続写像で、区間はすべて有界閉区間とします。<InlineMath math="f(J)\supset K" /> のとき、「<InlineMath math="J" /> は <InlineMath math="K" /> を被覆する」とよび、<InlineMath math="J\to K" /> と書くことにします。まず、被覆から、像がちょうど <InlineMath math="K" /> となる部分区間が取り出せることを示します。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (被覆補題)">
                <p><InlineMath math="J,K" /> を有界閉区間とし、<InlineMath math="f(J)\supset K" /> とする。このとき、<InlineMath math="J" /> の有界閉部分区間 <InlineMath math="J'" /> で、<InlineMath math="f(J') = K" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K = [c,d]" /> とおく。中間値の定理より、<InlineMath math="J" /> の点 <InlineMath math="p,q" /> で <InlineMath math="f(p) = c" />、<InlineMath math="f(q) = d" /> となるものがある。<InlineMath math="c = d" /> なら <InlineMath math="J' = \{p\}" /> でよいので、<InlineMath math="c<d" /> とする。以下 <InlineMath math="p<q" /> の場合を示す（<InlineMath math="p>q" /> の場合も同様）。</p>
                <p><InlineMath math="p' = \max\{x\in[p,q] : f(x) = c\}" />、<InlineMath math="q' = \min\{x\in[p',q] : f(x) = d\}" /> とおく。<InlineMath math="p'<q'" /> である。<InlineMath math="x\in(p',q')" /> で <InlineMath math="f(x)<c" /> となる点があれば、<InlineMath math="f(q) = d>c" /> と中間値の定理から <InlineMath math="(x,q)" /> に値 <InlineMath math="c" /> をとる点があり、<InlineMath math="p'" /> の最大性に反する。同様に、<InlineMath math="f(x)>d" /> となる点があれば、<InlineMath math="(p',x)" /> に値 <InlineMath math="d" /> をとる点があり、<InlineMath math="q'" /> の最小性に反する。よって <InlineMath math="f([p',q'])\subset[c,d]" /> で、端点の値から <InlineMath math="f([p',q']) = K" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題を繰り返し使うと、被覆の鎖に沿った周期点が得られます。</p>

            <ContentBox type="lemma" title="Lemma 2.2-2 (被覆の閉じた鎖と周期点)">
                <p>有界閉区間 <InlineMath math="J_0,J_1,\ldots,J_{n-1}" /> が、<InlineMath math="J_0\to J_1\to\cdots\to J_{n-1}\to J_0" /> をみたすとする（<InlineMath math="f(J_i)\supset J_{i+1}" />、<InlineMath math="J_n = J_0" />）。このとき、<InlineMath math="f^n(x) = x" /> かつ <InlineMath math="f^i(x)\in J_i" />（<InlineMath math="0\le i<n" />）を満たす点 <InlineMath math="x\in J_0" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_n = J_0" /> とおき、<InlineMath math="k = n-1,\ldots,0" /> の順に、Lemma 2.2-1 を <InlineMath math="f(J_k)\supset J_{k+1}\supset A_{k+1}" /> に適用して、<InlineMath math="A_k\subset J_k" /> で <InlineMath math="f(A_k) = A_{k+1}" /> となるものをとる。すると <InlineMath math="A_0\subset J_0" /> で、<InlineMath math="f^n(A_0) = A_n = J_0\supset A_0" /> である。</p>
                <p><InlineMath math="A_0 = [u,v]" /> とおく。<InlineMath math="f^n(A_0)\supset A_0" /> より、<InlineMath math="p,q\in A_0" /> で <InlineMath math="f^n(p) = u\le p" />、<InlineMath math="f^n(q) = v\ge q" /> となるものがある。連続関数 <InlineMath math="f^n(x)-x" /> は <InlineMath math="p" /> で <InlineMath math="\le0" />、<InlineMath math="q" /> で <InlineMath math="\ge0" /> なので、中間値の定理から <InlineMath math="A_0" /> に零点 <InlineMath math="x" /> がある。<InlineMath math="f^i(x)\in f^i(A_0) = A_i\subset J_i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">周期3の定理</h2>
            <p className="leading-relaxed">補題を使って、周期3の周期点から、すべての周期の周期点を作ります。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (周期3は全周期を導く)">
                <p>区間 <InlineMath math="I" /> 上の連続写像 <InlineMath math="f" /> が周期 <InlineMath math="3" /> の周期点をもつならば、任意の正整数 <InlineMath math="n" /> に対し、<InlineMath math="f" /> は最小周期 <InlineMath math="n" /> の周期点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>周期3の軌道を <InlineMath math="a<b<c" /> とする。<InlineMath math="f(a) = b" />、<InlineMath math="f(b) = c" />、<InlineMath math="f(c) = a" /> の場合を示す。もう1つの場合 <InlineMath math="f(a) = c" />、<InlineMath math="f(c) = b" />、<InlineMath math="f(b) = a" /> は、座標を <InlineMath math="x\mapsto-x" /> で反転すると、この場合に帰着する。<InlineMath math="I_1 = [a,b]" />、<InlineMath math="I_2 = [b,c]" /> とおくと、中間値の定理より次が成り立つ。</p>
                <BlockMath math="\begin{aligned} f(I_1) &\supset [b,c] = I_2, \\ f(I_2) &\supset [a,c] = I_1\cup I_2 \end{aligned}" />
                <p>すなわち <InlineMath math="I_1\to I_2" />、<InlineMath math="I_2\to I_1" />、<InlineMath math="I_2\to I_2" /> である。</p>
                <p><InlineMath math="n = 1" /> では、<InlineMath math="I_2\to I_2" /> に Lemma 2.2-2 を適用して固定点を得る。<InlineMath math="n\ge2" /> では、閉じた鎖 <InlineMath math="I_2\to\cdots\to I_2\to I_1\to I_2" />（<InlineMath math="I_2" /> を <InlineMath math="n-1" /> 個並べ、最後に <InlineMath math="I_1" /> を置く）に Lemma 2.2-2 を適用して、<InlineMath math="f^n(x) = x" /> を満たす <InlineMath math="x\in I_2" /> を得る。この <InlineMath math="x" /> の最小周期が <InlineMath math="n" /> であることを示す。</p>
                <p>最小周期 <InlineMath math="m" /> が <InlineMath math="m<n" /> を満たすと仮定する。<InlineMath math="0\le n-1-m\le n-2" /> であるから、<InlineMath math="f^{n-1}(x) = f^{n-1-m}(x)" /> は <InlineMath math="I_1" /> にも <InlineMath math="I_2" /> にも入り、<InlineMath math="f^{n-1}(x) = b" /> である。よって <InlineMath math="x = f^n(x) = f(b) = c" /> となる。<InlineMath math="n = 2" /> のときは <InlineMath math="f(x) = f^{n-1}(x) = b" /> で、<InlineMath math="x = c" /> が <InlineMath math="f(c) = a
e b" /> に矛盾する。<InlineMath math="n\ge3" /> のときは <InlineMath math="1\le n-2" /> より <InlineMath math="f(x)\in I_2" /> であるが、<InlineMath math="f(x) = f(c) = a
otin I_2" /> で矛盾する。したがって最小周期は <InlineMath math="n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">実際に周期3の軌道をもつ写像で、すべての周期が実現されていることを見ます。</p>

            <ContentBox type="example" title="Example 2.2-1 (周期3をもつ折れ線写像)">
                <p><InlineMath math="I = [1,3]" /> 上の写像 <InlineMath math="f(x) = x+1" />（<InlineMath math="1\le x\le2" />）、<InlineMath math="f(x) = 7-2x" />（<InlineMath math="2\le x\le3" />）は、<InlineMath math="1\to2\to3\to1" /> の周期3の軌道をもつ。Theorem 2.2-1 より、あらゆる周期の周期点がある。たとえば周期2の点は、<InlineMath math="I_1 = [1,2]\to I_2 = [2,3]\to I_1" /> から得られ、<InlineMath math="f^2(x) = 7-2(x+1) = 5-2x" />（<InlineMath math="x\in[1,2]" /> で <InlineMath math="x+1\in[2,3]" />）を解くと <InlineMath math="x = 5/3" /> で、<InlineMath math="f(5/3) = 8/3" />、<InlineMath math="f(8/3) = 7-16/3 = 5/3" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シャルコフスキーの順序と定理</h2>
            <p className="leading-relaxed">周期3は、あらゆる周期を導く特別な周期です。他の周期の間にも、同様の包含関係があります。それを記述するのが、次の順序です。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (シャルコフスキー順序)">
                <p>正整数全体を、次の順に並べたものを<b>シャルコフスキー順序（Sharkovsky ordering）</b>といい、<InlineMath math="m\triangleright n" /> と書く。</p>
                <BlockMath math="\begin{aligned} &3\triangleright5\triangleright7\triangleright\cdots \\ &\triangleright2\cdot3\triangleright2\cdot5\triangleright\cdots \\ &\triangleright2^2\cdot3\triangleright2^2\cdot5\triangleright\cdots \\ &\triangleright\cdots\triangleright2^3\triangleright2^2\triangleright2\triangleright1 \end{aligned}" />
                <p>すなわち、<InlineMath math="1" /> より大きい奇数を小さい順に、続いて、各奇数 <InlineMath math="k\ge3" /> の <InlineMath math="2^j" /> 倍を <InlineMath math="j = 1,2,\ldots" /> の順に、最後に <InlineMath math="2" /> の冪を大きい方から順に並べる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (順序の例)">
                <p><InlineMath math="3\triangleright5" />、<InlineMath math="5\triangleright6" />（奇数のあとに偶数がくる）、<InlineMath math="6\triangleright10" />、<InlineMath math="12\triangleright8" />（<InlineMath math="2^2\cdot3" /> は <InlineMath math="2" /> の冪より先）、<InlineMath math="8\triangleright4\triangleright2\triangleright1" /> である。最も上位が <InlineMath math="3" />、最も下位が <InlineMath math="1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">周期点の存在は、この順序の下に向かって伝わります。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (シャルコフスキーの定理)">
                <p>区間 <InlineMath math="I" /> 上の連続写像 <InlineMath math="f" /> が最小周期 <InlineMath math="m" /> の周期点をもち、<InlineMath math="m\triangleright n" /> ならば、<InlineMath math="f" /> は最小周期 <InlineMath math="n" /> の周期点をもつ。この順序は最良である。すなわち、各 <InlineMath math="m" /> に対し、周期をもつ <InlineMath math="n" /> の集合が、<InlineMath math="n = m" /> または <InlineMath math="m\triangleright n" /> となる <InlineMath math="n" /> の全体にちょうど一致する連続写像が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>前半は、周期 <InlineMath math="m" /> の軌道の点を小さい順に並べ、隣り合う点がつくる区間の間の被覆関係を、有向グラフとして書き出す。Theorem 2.2-1 と同様に、グラフ上の閉じた道に Lemma 2.2-2 を適用すれば周期点が得られ、道の長さと最小周期の関係を調べることで、<InlineMath math="m\triangleright n" /> であるすべての <InlineMath math="n" /> について、周期 <InlineMath math="n" /> の道が存在することがわかる。偶数周期の場合は、<InlineMath math="f^2" /> に対する帰納法に帰着させる。</p>
                <p>後半は、各 <InlineMath math="m" /> に対し、周期 <InlineMath math="m" /> の軌道が、被覆グラフで最も少ない道しか生まない特別な並び方（シュテファン軌道）をもつ折れ線写像を構成すればよい。詳しい構成は、この教材の範囲外である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理から、周期の集合の可能な形が決まります。</p>

            <ContentBox type="example" title="Example 2.2-3 (ロジスティック写像の周期)">
                <p>ロジスティック写像 <InlineMath math="f_r" /> が、<InlineMath math="r = 3.5" /> で周期 <InlineMath math="4" /> の軌道をもつなら、定理から周期 <InlineMath math="2" /> と <InlineMath math="1" /> の軌道もある（これは実際に確かめられる）。一方、<InlineMath math="r<3.8284\ldots = 1+\sqrt8" /> では周期 <InlineMath math="3" /> の軌道がない。<InlineMath math="r = 1+\sqrt8" /> で周期 <InlineMath math="3" /> の軌道が現れた瞬間に、周期 <InlineMath math="5,7,\ldots" />、あらゆる周期の軌道が一斉に存在する。<InlineMath math="r = 4" /> では、Proposition 2.1-3 の共役から、すべての周期の軌道がある。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、定理が述べていないことを整理します。</p>

            <ContentBox type="remark" title="シャルコフスキーの定理が述べないこと">
                <p>定理は周期点の存在についての主張で、安定性や、軌道がどのくらいの割合の点を占めるかについては何も述べません。たとえば周期3をもつ写像でも、ほとんどすべての点は、安定な周期軌道に引き寄せられる場合があります（周期窓）。つまり周期3は、カオス的な振る舞いが存在する「かもしれない」ことを保証しますが、典型的な点がカオス的であることまでは保証しません。この区別は、後の章（第7章）でカオスの定義を精密にするときに重要になります。また、定理は1次元の区間（および円周の持ち上げの一部）に固有の性質で、高次元の写像には一般に成り立ちません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>被覆 <InlineMath math="J\to K" /> の閉じた鎖は、周期点を生む（Lemma 2.2-1、Lemma 2.2-2）。</li>
                    <li>区間の連続写像が周期3の周期点をもてば、あらゆる周期の周期点をもつ（Theorem 2.2-1）。</li>
                    <li>一般には、周期の存在はシャルコフスキー順序に従って下位に伝わり、この順序は最良である（Definition 2.2-1、Theorem 2.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
