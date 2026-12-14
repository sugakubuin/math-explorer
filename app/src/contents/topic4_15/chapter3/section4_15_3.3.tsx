import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_3_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">相互律により、誘導表現の既約成分は、部分群の上の内積で数えられます。しかし、指標表を作るときには、誘導指標の値そのものを知りたいこともあります。この節では、誘導表現の指標を、部分群の指標から直接計算する公式を導きます。剰余類の写しを入れ替える作用のトレースを考えるのが、その方法です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">誘導指標の公式</h2>

            <p className="leading-relaxed">群の元の作用は、<InlineMath math="W" /> の写しを移し合います。トレースに寄与するのは、自分自身に移る写しだけです。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (誘導指標の公式)">
                <p><InlineMath math="\psi" /> を <InlineMath math="H" /> の表現 <InlineMath math="W" /> の指標とする。<InlineMath math="\psi" /> を <InlineMath math="H" /> の外では <InlineMath math="0" /> として <InlineMath math="\dot{\psi}" /> と書くと、次が成り立つ。</p>
                <BlockMath math="(\mathrm{Ind}\, \psi)(g) = \sum_{i=1}^{m} \dot{\psi}(t_i^{-1} g t_i)" />
                <p className="mt-2">さらに次の形にも書ける。</p>
                <BlockMath math="(\mathrm{Ind}\, \psi)(g) = \frac{1}{|H|} \sum_{x \in G} \dot{\psi}(x^{-1} g x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.1-1 により、<InlineMath math="g" /> は写し <InlineMath math="t_i f_W" /> を <InlineMath math="t_j f_W" /> に移す。ここで <InlineMath math="g t_i = t_j h" /> である。トレースに寄与するのは <InlineMath math="j = i" />、すなわち <InlineMath math="t_i^{-1} g t_i = h \in H" /> の写しだけで、その寄与は <InlineMath math="\psi(h)" /> である。これで第1式を得る。</p>
                <p className="mt-2"><InlineMath math="x = t_i k" />（<InlineMath math="k \in H" />）と書くと、<InlineMath math="x^{-1} g x = k^{-1} (t_i^{-1} g t_i) k" /> であり、<InlineMath math="\psi" /> は <InlineMath math="H" /> の類関数だから、<InlineMath math="\dot{\psi}" /> の値は <InlineMath math="k" /> によらない。これで第2式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第2式の右辺は、<InlineMath math="\psi" /> が表現の指標でなく、<InlineMath math="H" /> の任意の類関数でも意味をもちます。これで定まる <InlineMath math="G" /> の関数を、<b>誘導類関数</b>と呼び、同じ記号 <InlineMath math="\mathrm{Ind}\, \psi" /> で表します。</p>

            <ContentBox type="example" title="Example 3.3-1 (3次巡回群からの誘導指標)">
                <p><InlineMath math="H = C_3 \subset S_3" /> の指標 <InlineMath math="\psi(r) = \omega" /> を誘導する。代表を <InlineMath math="e, s" /> とする。<InlineMath math="g = r" /> では <InlineMath math="\psi(r) + \psi(s r s) = \omega + \omega^2 = -1" /> である。<InlineMath math="g = s" /> は <InlineMath math="H" /> の外なので値は <InlineMath math="0" />、<InlineMath math="g = e" /> では <InlineMath math="2" /> となる。<InlineMath math="\chi_W" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">指数が小さい部分群では、この公式で簡単に指標が求まります。</p>

            <ContentBox type="example" title="Example 3.3-2 (4次対称群の置換指標)">
                <p><InlineMath math="S_4" /> で <InlineMath math="4" /> を固定する部分群 <InlineMath math="S_3" /> の自明指標を誘導すると、剰余類は点 <InlineMath math="1, 2, 3, 4" /> に対応し、値は不動点の個数になる。類の順に <InlineMath math="(4, 2, 0, 1, 0)" /> であり、自明指標と 3 次の既約指標の和である。</p>
            </ContentBox>

            <p className="leading-relaxed">誘導類関数は、相互律と射影公式を、類関数のままで満たします。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (誘導類関数の性質)">
                <p><InlineMath math="\psi" /> を <InlineMath math="H" /> の類関数、<InlineMath math="\alpha" /> を <InlineMath math="G" /> の類関数とする。</p>
                <p className="mt-2">(1) <InlineMath math="\mathrm{Ind}\, \psi" /> は <InlineMath math="G" /> の類関数である。</p>
                <p className="mt-2">(2) 次が成り立つ。</p>
                <BlockMath math="\langle \mathrm{Ind}\, \psi, \alpha \rangle_G = \langle \psi, \mathrm{Res}\, \alpha \rangle_H" />
                <p className="mt-2">(3) 次が成り立つ。</p>
                <BlockMath math="\mathrm{Ind}(\psi \cdot \mathrm{Res}\, \alpha) = (\mathrm{Ind}\, \psi) \cdot \alpha" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="g" /> を <InlineMath math="y g y^{-1}" /> に置き換えると、和の変数 <InlineMath math="x" /> を <InlineMath math="y^{-1} x" /> に取り替えるだけである。</p>
                <p className="mt-2">(2) 左辺は</p>
                <BlockMath math="\frac{1}{|G| \, |H|} \sum_{g, x} \dot{\psi}(x^{-1} g x) \, \overline{\alpha(g)}" />
                <p className="mt-2">である。<InlineMath math="k = x^{-1} g x" /> とおくと <InlineMath math="\alpha(g) = \alpha(k)" /> であり、各 <InlineMath math="x" /> の寄与は等しいので右辺になる。</p>
                <p className="mt-2">(3) 和の各項で <InlineMath math="\alpha(x^{-1} g x) = \alpha(g)" /> だから、外に出せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">共役類の情報を使うと、公式は次のように書けます。大きな群では、この形が便利です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">具体例</h2>

            <ContentBox type="proposition" title="Proposition 3.3-2 (共役類を使った公式)">
                <p><InlineMath math="g" /> の <InlineMath math="G" /> における共役類と <InlineMath math="H" /> の共通部分が、<InlineMath math="H" /> の共役類の代表 <InlineMath math="h_1, \ldots, h_k" /> をもつ類に分かれるとする。このとき次が成り立つ。</p>
                <BlockMath math="(\mathrm{Ind}\, \psi)(g) = |C_G(g)| \sum_{j=1}^{k} \frac{\psi(h_j)}{|C_H(h_j)|}" />
                <p className="mt-2"><InlineMath math="g" /> が <InlineMath math="H" /> のどの元とも共役でなければ、値は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x^{-1} g x = y" /> となる <InlineMath math="x" /> の個数は、<InlineMath math="y" /> が <InlineMath math="g" /> と共役なら <InlineMath math="|C_G(g)|" /> である。<InlineMath math="h_j" /> の <InlineMath math="H" /> での共役類は <InlineMath math="|H| / |C_H(h_j)|" /> 個の元をもつ。定理の第2式の和をこれらに分けて数えればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式の利点は、群全体の和をとらなくてよいことです。中心化群の位数と、部分群の中の類の代表だけで値が定まります。</p>

            <ContentBox type="example" title="Example 3.3-3 (5次対称群への誘導)">
                <p><InlineMath math="H = \langle c \rangle" />（<InlineMath math="c = (1\,2\,3\,4\,5)" />）から <InlineMath math="S_5" /> への誘導を考える。<InlineMath math="c" /> の中心化群は <InlineMath math="G" /> でも <InlineMath math="H" /> でも位数 <InlineMath math="5" /> で、<InlineMath math="c" /> と共役な <InlineMath math="H" /> の元は <InlineMath math="c, c^2, c^3, c^4" /> の4つである。指標 <InlineMath math="\psi(c) = \zeta = e^{2\pi i/5}" /> に対し</p>
                <BlockMath math="(\mathrm{Ind}\, \psi)(c) = \zeta + \zeta^2 + \zeta^3 + \zeta^4 = -1" />
                <p className="mt-2">であり、単位元での値は <InlineMath math="24" />、他の類では <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">誘導指標は一般には可約です。この例の指標のノルムは <InlineMath math="(24^2 + 24)/120 = 5" /> で、5個以下の既約指標の和になります。どんなときに既約になるかは、次の節で調べます。</p>

            <ContentBox type="remark" title="指標表の作り方">
                <p>指標表を完成させるには、巡回部分群などから誘導した指標をたくさん作り、既知の既約指標との内積を引いて、残りを調べる方法が有効です。Frobenius が対称群の指標を求めたのも、ヤング部分群からの誘導指標を使う方法でした。</p>
            </ContentBox>

            <p className="leading-relaxed">指標公式を使うときは、まず、誘導指標の台が部分群の共役の和集合に含まれることに注目します。どの部分群の元とも共役でない元では、値は必ず <InlineMath math="0" /> です。単位元での値は、指数と次数の積になります。これらは、計算結果の簡単な検算になります。また、部分群を大きく取るほど、剰余類が少なくなり、誘導指標は小さく分解しやすいものになります。指標表の未知の行を探すときは、なるべく大きな部分群の指標から誘導するのがこつです。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>誘導指標は、自分自身に移る剰余類の寄与の和である（Theorem 3.3-1）。</li>
                    <li>誘導類関数についても、相互律と射影公式が成り立つ。</li>
                    <li>中心化群の位数を使うと、共役類ごとに値を計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
