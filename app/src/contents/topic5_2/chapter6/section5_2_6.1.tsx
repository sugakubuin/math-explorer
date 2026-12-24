import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NonlinearElliptic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この章では、これまでの理論が、非線形の方程式にどう広がるかを、概観します。線形の理論は、重ね合わせの原理に支えられていました。非線形になると、解の構成に新しい道具が必要です。各節では、中心となる考え方を、一つの結果と、簡単な例で紹介します。</p>

            <p className="leading-relaxed">この節では、非線形の楕円型方程式 <InlineMath math="-\Delta u + g(u) = f" /> や、<InlineMath math="-\Delta u = f(x, u)" /> の弱解の存在を示す、2 つの方法を紹介します。第 5 章の直接法は、方程式がエネルギーの最小化として書けるときに使えました。ここで扱う<b>単調作用素の方法</b>は、エネルギーが存在しない場合にも使えます。また<b>上下解の方法</b>は、不等式をみたす 2 つの関数から、解を、反復で作ります。<InlineMath math="\Omega" /> は有界な開集合、<InlineMath math="H_0^1(\Omega)" /> のノルムは <InlineMath math="\|u\| = \|\nabla u\|_{L^2}" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調作用素の方法</h2>

            <ContentBox type="definition" title="Definition 6.1-1 (単調作用素)">
                <p><InlineMath math="X" /> を、反射的なバナッハ空間とし、<InlineMath math="T: X \to X^*" /> を、写像とする。<InlineMath math="T" /> が、次を満たすとき、<b>単調</b>であるという。</p>
                <BlockMath math="\langle Tu - Tv, u - v\rangle \ge 0 \qquad (u, v \in X)" />
                <p><InlineMath math="\|u\| \to \infty" /> のとき <InlineMath math="\dfrac{\langle Tu, u\rangle}{\|u\|} \to \infty" /> となるとき、<InlineMath math="T" /> は<b>強圧的</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.1-1 (<InlineMath math="p" /> ラプラシアンの単調性)</span>}>
                <p><InlineMath math="X = W_0^{1,p}(\Omega)" />、<InlineMath math="\langle Tu, v\rangle = \displaystyle \int|\nabla u|^{p-2}\nabla u \cdot \nabla v\,dx" /> とする。<InlineMath math="\xi \mapsto |\xi|^p/p" /> の凸性から、<InlineMath math="(|a|^{p-2}a - |b|^{p-2}b) \cdot (a - b) \ge 0" />（<InlineMath math="a, b \in \mathbb{R}^n" />）なので、<InlineMath math="T" /> は単調である。たとえば、<InlineMath math="n = 1" />、<InlineMath math="p = 4" /> では、<InlineMath math="a = 2" />、<InlineMath math="b = 1" /> で <InlineMath math="(8 - 1)(2 - 1) = 7 \ge 0" /> である。また、<InlineMath math="\langle Tu, u\rangle = \|\nabla u\|_{L^p}^p" /> なので、<InlineMath math="p > 1" /> から強圧的である。</p>
            </ContentBox>

            <p className="leading-relaxed">単調で強圧的な作用素は、全射になります。これは、ブラウダーとミンティによる定理です。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (ミンティ＝ブラウダーの定理)">
                <p><InlineMath math="X" /> を、可分で反射的なバナッハ空間とし、<InlineMath math="T: X \to X^*" /> を、有界（有界集合を有界集合に写す）、連続、単調かつ強圧的な作用素とする。このとき、すべての <InlineMath math="\ell \in X^*" /> について、<InlineMath math="Tu = \ell" /> となる <InlineMath math="u \in X" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）<InlineMath math="X" /> の有限次元部分空間の増大列 <InlineMath math="X_m" /> をとる。有限次元では、<InlineMath math="T" /> の連続性と強圧性から、ブラウワーの不動点定理（の帰結）により、<InlineMath math="\langle Tu_m, v\rangle = \langle\ell, v\rangle" />（<InlineMath math="v \in X_m" />）となる <InlineMath math="u_m \in X_m" /> が存在する。強圧性から <InlineMath math="\{u_m\}" /> は有界で、反射性から、<InlineMath math="u_m \rightharpoonup u" />（弱収束）と、<InlineMath math="Tu_m \rightharpoonup \chi" />（<InlineMath math="X^*" /> で、<InlineMath math="T" /> の有界性による）としてよい。<InlineMath math="m" /> を動かして、<InlineMath math="\chi = \ell" /> が分かる。次に、<InlineMath math="\chi = Tu" /> を示す。これが<b>ミンティの技巧</b>で、単調性から <InlineMath math="\langle Tu_m - Tv, u_m - v\rangle \ge 0" />（<InlineMath math="v \in X" />）で、<InlineMath math="\langle Tu_m, u_m\rangle = \langle\ell, u_m\rangle \to \langle\ell, u\rangle" /> なので、<InlineMath math="\langle\ell - Tv, u - v\rangle \ge 0" /> を得る。<InlineMath math="v = u - tw" />（<InlineMath math="t > 0" />）として <InlineMath math="t \to 0" /> とすると、連続性から、<InlineMath math="\langle\ell - Tu, w\rangle \ge 0" />（<InlineMath math="w" /> は任意）で、<InlineMath math="Tu = \ell" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、単調な非線形項をもつ具体的な方程式に応用します。</p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (単調な非線形項をもつ方程式)">
                <p><InlineMath math="n \le 3" /> とし、<InlineMath math="g: \mathbb{R} \to \mathbb{R}" /> を、連続で単調非減少、<InlineMath math="g(0) = 0" /> で、<InlineMath math="|g(s)| \le C(1 + |s|^5)" /> を満たす関数とする。<InlineMath math="f \in H^{-1}(\Omega)" /> に対し、次の方程式は、ただ一つの弱解 <InlineMath math="u \in H_0^1(\Omega)" /> をもつ。</p>
                <BlockMath math="-\Delta u + g(u) = f \ \text{ in } \Omega, \qquad u = 0 \ \text{ on } \partial\Omega" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\langle Tu, v\rangle = \displaystyle \int(\nabla u \cdot \nabla v + g(u)v)\,dx" /> とおく。<InlineMath math="n \le 3" /> では、<InlineMath math="H_0^1 \subset L^6" /> で、<InlineMath math="|g(u)| \le C(1 + |u|^5) \in L^{6/5}" /> なので、<InlineMath math="T: H_0^1 \to H^{-1}" /> は、有界で連続である。<InlineMath math="g" /> が単調非減少なので、<InlineMath math="\langle Tu - Tv, u - v\rangle = \|u - v\|^2 + \displaystyle \int(g(u) - g(v))(u - v) \ge \|u - v\|^2" /> で、<InlineMath math="T" /> は単調で、かつ（<InlineMath math="v = 0" /> として）<InlineMath math="\langle Tu, u\rangle \ge \|u\|^2" /> から強圧的である。Theorem 6.1-1 により、解が存在し、上の不等式から、<InlineMath math="Tu = Tv" /> なら <InlineMath math="u = v" />、つまり解は一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単調作用素の方法は、変分問題として書けない方程式にも、使えます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">上下解の方法</h2>

            <p className="leading-relaxed">非線形項が、<InlineMath math="u" /> について単調でないときは、別の方法が必要です。<InlineMath math="f(x, u)" /> が、<InlineMath math="u" /> とともに増減するとき、方程式 <InlineMath math="-\Delta u = f(x, u)" /> を、不等式で挟む 2 つの関数から、解を反復で作る方法があります。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (上解と下解)">
                <p><InlineMath math="f: \Omega \times \mathbb{R} \to \mathbb{R}" /> を、連続とする。<InlineMath math="\underline{u} \in H^1(\Omega) \cap C(\bar{\Omega})" /> が、<InlineMath math="\partial\Omega" /> で <InlineMath math="\underline{u} \le 0" /> で、すべての <InlineMath math="v \in H_0^1" />、<InlineMath math="v \ge 0" /> について、次を満たすとき、<InlineMath math="-\Delta u = f(x, u)" /> の<b>下解</b>という。</p>
                <BlockMath math="\int_\Omega\nabla\underline{u} \cdot \nabla v\,dx \le \int_\Omega f(x, \underline{u})\,v\,dx" />
                <p>不等号の向きを逆にし、<InlineMath math="\bar{u} \ge 0" />（<InlineMath math="\partial\Omega" /> で）とするとき、<b>上解</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (ロジスティック型方程式の上下解)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="f(x, u) = 12u(1 - u)" /> とする。<InlineMath math="\underline{u} = 0.1\sin\pi x" /> は、<InlineMath math="v \ge 0" /> に対し、<InlineMath math="\displaystyle \int\underline{u}'v' = 0.1\pi^2\int\sin\pi x\,v\,dx" /> で、<InlineMath math="f(\underline{u}) = 12 \cdot 0.1\sin\pi x\,(1 - 0.1\sin\pi x) \ge 0.1\sin\pi x \cdot 12 \cdot 0.9 = 10.8 \cdot 0.1\sin\pi x" /> である。<InlineMath math="\pi^2 \approx 9.87 \le 10.8" /> なので、<InlineMath math="\underline{u}" /> は下解である。<InlineMath math="\bar{u} = 1" /> は、<InlineMath math="\bar{u}' = 0" />、<InlineMath math="f(\bar{u}) = 0" /> なので、<InlineMath math="0 \ge 0" /> で上解である。<InlineMath math="\underline{u} \le \bar{u}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">上解と下解の間に、解が存在することを、示します。</p>

            <ContentBox type="theorem" title="Theorem 6.1-3 (上下解の方法)">
                <p><InlineMath math="f" /> は、<InlineMath math="\Omega \times \mathbb{R}" /> で連続で、<InlineMath math="\underline{u} \le \bar{u}" /> を、それぞれ下解、上解とし、<InlineMath math="[\min\underline{u}, \max\bar{u}]" /> で、<InlineMath math="s" /> について、リプシッツ定数 <InlineMath math="K" /> でリプシッツ連続とする。このとき、<InlineMath math="-\Delta u = f(x, u)" />、<InlineMath math="u|_{\partial\Omega} = 0" /> の弱解 <InlineMath math="u \in H_0^1" /> で、<InlineMath math="\underline{u} \le u \le \bar{u}" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda \ge K" /> とし、<InlineMath math="h(x, s) = f(x, s) + \lambda s" /> とおく。<InlineMath math="s \mapsto h(x, s)" /> は、非減少である。<InlineMath math="w \in L^2" /> に対し、<InlineMath math="u = Tw" /> を、<InlineMath math="-\Delta u + \lambda u = h(x, w)" /> の、<InlineMath math="H_0^1" /> での弱解（ラックス＝ミルグラムの定理、Theorem 2.2-1）とする。</p>
                <p>（比較）<InlineMath math="\underline{u} \le w_1 \le w_2 \le \bar{u}" /> ならば、<InlineMath math="Tw_1 \le Tw_2" /> である。実際、<InlineMath math="z = Tw_1 - Tw_2" /> とおくと、<InlineMath math="z \in H_0^1" /> で、<InlineMath math="v = z^+ \ge 0" /> をテスト関数にすると、<InlineMath math="\|\nabla z^+\|^2 + \lambda\|z^+\|^2 = \displaystyle \int(h(w_1) - h(w_2))z^+ \le 0" /> となり、<InlineMath math="z^+ = 0" /> である。同様に、下解の不等式から <InlineMath math="\underline{u} \le T\underline{u}" /> が、上解の不等式から <InlineMath math="T\bar{u} \le \bar{u}" /> が、<InlineMath math="(\underline{u} - T\underline{u})^+" /> と <InlineMath math="(T\bar{u} - \bar{u})^+" /> をテスト関数に、同じ議論で得られる。</p>
                <p><InlineMath math="u_0 = \underline{u}" />、<InlineMath math="u_{k+1} = Tu_k" /> とおくと、<InlineMath math="u_0 \le u_1 \le \cdots \le \bar{u}" /> で、単調な列である。したがって、<InlineMath math="u_k" /> は、ほとんどすべての <InlineMath math="x" /> で <InlineMath math="u_\infty" /> に収束し、有界なので <InlineMath math="L^2" /> で収束する。<InlineMath math="u_k" /> の <InlineMath math="H_0^1" /> ノルムは、方程式にテスト関数 <InlineMath math="u_{k+1}" /> を代入したエネルギー評価で有界なので、<InlineMath math="u_k \rightharpoonup u" />（<InlineMath math="H_0^1" /> で弱収束）で、<InlineMath math="h(x, u_k) \to h(x, u)" />（<InlineMath math="L^2" /> で、リプシッツ連続性による）である。極限をとると、<InlineMath math="-\Delta u + \lambda u = h(x, u)" />、つまり <InlineMath math="-\Delta u = f(x, u)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の結論を、先ほどの例で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-3 (ロジスティック型方程式の解)">
                <p>Example 6.1-2 の <InlineMath math="\underline{u} = 0.1\sin\pi x" />、<InlineMath math="\bar{u} = 1" /> に Theorem 6.1-3 を適用する（<InlineMath math="f = 12u(1 - u)" /> は、<InlineMath math="[0, 1]" /> でリプシッツ連続で、<InlineMath math="K = 12" />）。したがって、<InlineMath math="-u'' = 12u(1 - u)" />、<InlineMath math="u(0) = u(1) = 0" /> の、<InlineMath math="0.1\sin\pi x \le u \le 1" /> を満たす弱解が存在する。特に、<InlineMath math="u" /> は、自明でない正の解である。<InlineMath math="f(0) = 0" /> なので、<InlineMath math="u \equiv 0" /> も解で、この方程式には、少なくとも 2 つの解がある。</p>
            </ContentBox>

            <p className="leading-relaxed">2 つの方法を比べて、それぞれの特徴を整理します。</p>

            <ContentBox type="remark" title="2 つの方法の使い分け">
                <p>単調作用素の方法は、<InlineMath math="T" /> が単調であることを使い、解の一意性まで得られますが、非線形項が、単調でなければ使えません。上下解の方法は、単調性を要しませんが、解の一意性は保証されず、上下解を、具体的に見つける必要があります。2 つの解（Example 6.1-3 の <InlineMath math="0" /> と <InlineMath math="u" />）が共存するのは、後者の方法の特徴です。</p>
                <p>ほかに、シャウダーの不動点定理（コンパクトな凸集合から自分自身への連続写像は、不動点をもつ）を、写像 <InlineMath math="w \mapsto u" />（<InlineMath math="-\Delta u = f(x, w)" /> の解）に使う方法もあります。<InlineMath math="f" /> の増大度に条件をつけて、この写像が、有界集合を有界集合に写すことと、コンパクトであることを示します。第 5 章の山岳定理は、さらに別の方法で、エネルギーが下に有界でない場合の、解を与えます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、単調作用素の方法と上下解の方法という、変分構造を使わない 2 つの方法を示しました。次の §6.2 では、時間発展の方程式に移り、解の爆発と、定常解の安定性を調べます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単調で強圧的な作用素は、全射である（ミンティ＝ブラウダーの定理、Theorem 6.1-1）。これにより、<InlineMath math="-\Delta u + g(u) = f" />（<InlineMath math="g" /> は単調非減少）の弱解が、ただ一つ存在する（Theorem 6.1-2）。</li>
                    <li>上下解の方法は、上解と下解の間に、解が存在することを、単調な反復で示す（Theorem 6.1-3）。解の一意性は保証されない。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
